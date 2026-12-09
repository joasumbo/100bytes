import { Controller, Get, Header } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { R2Service } from '../r2/r2.service';
import { MarcaAguaService } from '../r2/marca-agua.service';

/**
 * Feed de produtos para o Google Merchant Center (RSS 2.0 com o espaço de nomes g:).
 * A loja publica-o em https://100bytes.co.ao/feed/google.xml (proxy para /api/feed/google.xml).
 * Envio e devoluções configuram-se no próprio Merchant Center.
 * As fotos vão sem marca d'água: o Google Shopping recusa fotos com logos.
 */
const SITE = (process.env.SITE_URL || 'https://100bytes.co.ao').replace(/\/$/, '');

const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const texto = (s: string | null | undefined, max: number) => {
  const t = String(s ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
};
const preco = (v: number) => `${Number(v || 0).toFixed(2)} AOA`;
/** só aceita códigos de barras válidos (8, 12, 13 ou 14 dígitos) */
const gtin = (b: string | null | undefined) => {
  const d = String(b ?? '').replace(/\D/g, '');
  return [8, 12, 13, 14].includes(d.length) ? d : null;
};

@Controller('feed')
export class FeedController {
  private cache: { em: number; xml: string } = { em: 0, xml: '' };

  constructor(
    private readonly prisma: PrismaService,
    private readonly r2: R2Service,
  ) {}

  @Get('google.xml')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  @Header('Cache-Control', 'public, max-age=1800')
  async google() {
    if (Date.now() - this.cache.em < 30 * 60 * 1000 && this.cache.xml) return this.cache.xml;

    const produtos = await this.prisma.product.findMany({
      where: { active: true, imageKeys: { isEmpty: false }, basePrice: { gt: 0 } },
      select: {
        id: true, name: true, slug: true, description: true, imageKeys: true, basePrice: true, salePrice: true,
        stock: true, trackStock: true, reference: true, winmaxCode: true,
        brand: { select: { name: true } },
        category: { select: { name: true, slug: true, parent: { select: { name: true, parent: { select: { name: true } } } } } },
      },
      orderBy: { createdAt: 'desc' },
    });
    const codigos = produtos.map((p) => p.winmaxCode).filter(Boolean) as string[];
    const [artigos, infos] = await Promise.all([
      this.prisma.winmaxArticle.findMany({ where: { code: { in: codigos } }, select: { code: true, barcode: true } }),
      this.prisma.winmaxArticleInfo.findMany({ where: { articleCode: { in: codigos } }, select: { articleCode: true, mpn: true, description: true } }),
    ]);
    const barras = new Map(artigos.map((a) => [a.code, a.barcode]));
    const info = new Map(infos.map((i) => [i.articleCode, i]));

    const itens = produtos.map((p) => {
      const url = `${SITE}/${p.category?.slug ?? 'produto'}/${p.slug}--${p.id}`;
      const emStock = !p.trackStock || p.stock > 0;
      const i = p.winmaxCode ? info.get(p.winmaxCode) : undefined;
      const codigo = gtin(p.winmaxCode ? barras.get(p.winmaxCode) : null);
      const mpn = i?.mpn || null;
      const tipo = [p.category?.parent?.parent?.name, p.category?.parent?.name, p.category?.name].filter(Boolean).join(' > ');
      const descricao = texto(p.description || i?.description, 4900) || p.name;
      const campos = [
        `<g:id>${esc(p.reference || p.id)}</g:id>`,
        `<g:title>${esc(texto(p.name, 150))}</g:title>`,
        `<g:description>${esc(descricao)}</g:description>`,
        `<g:link>${esc(url)}</g:link>`,
        `<g:image_link>${esc(this.r2.publicUrl(MarcaAguaService.original(p.imageKeys[0])))}</g:image_link>`,
        ...p.imageKeys.slice(1, 10).map((k) => `<g:additional_image_link>${esc(this.r2.publicUrl(MarcaAguaService.original(k)))}</g:additional_image_link>`),
        `<g:availability>${emStock ? 'in_stock' : 'out_of_stock'}</g:availability>`,
        `<g:price>${preco(p.basePrice)}</g:price>`,
        ...(p.salePrice && p.salePrice > 0 && p.salePrice < p.basePrice ? [`<g:sale_price>${preco(p.salePrice)}</g:sale_price>`] : []),
        `<g:condition>new</g:condition>`,
        ...(p.brand?.name ? [`<g:brand>${esc(p.brand.name)}</g:brand>`] : []),
        ...(codigo ? [`<g:gtin>${codigo}</g:gtin>`] : []),
        ...(mpn ? [`<g:mpn>${esc(mpn)}</g:mpn>`] : []),
        ...(!codigo && !(p.brand?.name && mpn) ? ['<g:identifier_exists>no</g:identifier_exists>'] : []),
        ...(tipo ? [`<g:product_type>${esc(tipo)}</g:product_type>`] : []),
      ];
      return `  <item>\n    ${campos.join('\n    ')}\n  </item>`;
    });

    this.cache = {
      em: Date.now(),
      xml:
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n' +
        `  <title>100 bytes</title>\n  <link>${SITE}</link>\n  <description>Produtos da 100 bytes, loja de informática em Luanda</description>\n` +
        itens.join('\n') +
        '\n</channel>\n</rss>\n',
    };
    return this.cache.xml;
  }
}
