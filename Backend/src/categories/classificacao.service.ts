import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { ARVORE_SITE, NoCategoria } from './arvore-site';
import { classificar } from './classificador';

/**
 * Árvore de categorias do site (definida pela 100 bytes) e classificação automática dos produtos.
 *
 * Corre a cada arranque do Backend (é seguro repetir):
 *  1. cria/atualiza as categorias da árvore (arvore = true);
 *  2. as categorias antigas (famílias do Winmax, criadas à mão) ficam inativas e o endereço
 *     antigo passa a redirecionar para a categoria nova onde está a maioria dos seus produtos;
 *  3. classifica os produtos do Winmax (os corrigidos à mão no admin, categoryManual, não mudam).
 */
@Injectable()
export class ClassificacaoService implements OnApplicationBootstrap {
  private readonly log = new Logger('Categorias');
  private ids: { em: number; mapa: Map<string, string> } = { em: 0, mapa: new Map() };
  private familias: { em: number; mapa: Map<string, string> } = { em: 0, mapa: new Map() };

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  onApplicationBootstrap() {
    if (String(this.config.get('CATEGORIAS_ARVORE') ?? 'true').toLowerCase() === 'false') return;
    setTimeout(() => this.aplicar().catch((e) => this.log.error('Aplicar árvore falhou: ' + (e?.message ?? e))), 5000);
  }

  /** slug → id das categorias da árvore (cache de 5 min) */
  private async idDe(slug: string) {
    if (Date.now() - this.ids.em > 5 * 60 * 1000) {
      const l = await this.prisma.category.findMany({ where: { arvore: true }, select: { id: true, slug: true } });
      this.ids = { em: Date.now(), mapa: new Map(l.map((c) => [c.slug, c.id])) };
    }
    return this.ids.mapa.get(slug) ?? null;
  }

  /** Nomes do caminho de famílias do Winmax (ex.: ["Hardware","Monitor","21/24"]) */
  private async caminhoWinmax(codigos: (string | null | undefined)[]) {
    if (Date.now() - this.familias.em > 10 * 60 * 1000) {
      const l = await this.prisma.winmaxFamily.findMany({ select: { id: true, name: true } });
      this.familias = { em: Date.now(), mapa: new Map(l.map((f) => [f.id, f.name])) };
    }
    const k = codigos.filter(Boolean) as string[];
    const ids = [k[0], k.slice(0, 2).join('.'), k.join('.')].filter((v, i, a) => v && a.indexOf(v) === i);
    return ids.map((i) => this.familias.mapa.get(i) ?? '').filter(Boolean);
  }

  /** Categoria (id) para um artigo do Winmax */
  async categoriaWinmax(nome: string, codigos: (string | null | undefined)[]) {
    const r = classificar(nome, await this.caminhoWinmax(codigos));
    return r.slug ? this.idDe(r.slug) : null;
  }

  /** Categoria (id) para um produto de outra origem (ex.: Stylus), com o caminho de famílias em texto */
  async categoriaPorNome(nome: string, familias: string[] = []) {
    const r = classificar(nome, familias);
    return r.slug ? this.idDe(r.slug) : null;
  }

  // ── Aplicar a árvore ──
  async aplicar() {
    const slugsArvore = new Set<string>();
    // slug → caminho de slugs desde a raiz (ex.: teclados-e-ratos → [informatica, acessorios-e-perifericos, teclados-e-ratos])
    const caminhoDe = new Map<string, string[]>();
    const recolher = (nos: NoCategoria[], acima: string[]) =>
      nos.forEach((n) => {
        slugsArvore.add(n.slug);
        caminhoDe.set(n.slug, [...acima, n.slug]);
        if (n.filhos) recolher(n.filhos, [...acima, n.slug]);
      });
    recolher(ARVORE_SITE, []);

    // 1) Redirecionamentos das categorias antigas: categoria nova onde cai a maioria dos produtos
    const antigas = await this.prisma.category.findMany({ where: { arvore: false }, select: { id: true, slug: true, parentId: true, active: true, winmaxFamilyId: true } });
    const produtos = await this.prisma.product.findMany({
      where: { winmaxCode: { not: null } },
      select: { id: true, name: true, categoryId: true, categoryManual: true, winmaxCode: true },
    });
    const artigos = new Map(
      (await this.prisma.winmaxArticle.findMany({
        where: { code: { in: produtos.map((p) => p.winmaxCode!) } },
        select: { code: true, familyCode: true, subFamilyCode: true, subSubFamilyCode: true },
      })).map((a) => [a.code, a]),
    );
    const destinoDe = new Map<string, string | null>(); // produto → slug novo
    const familiasDe = new Map<string, string[]>(); // produto → ids de família do Winmax ("1", "1.2", "1.2.3")
    for (const p of produtos) {
      const a = artigos.get(p.winmaxCode!);
      const k = [a?.familyCode, a?.subFamilyCode, a?.subSubFamilyCode].filter(Boolean) as string[];
      familiasDe.set(p.id, [k[0], k.slice(0, 2).join('.'), k.join('.')].filter(Boolean));
      destinoDe.set(p.id, classificar(p.name, await this.caminhoWinmax(k)).slug);
    }
    const jaRedirecionadas = new Set((await this.prisma.categoryRedirect.findMany({ select: { fromSlug: true } })).map((r) => r.fromSlug));
    let redirecionamentos = 0;
    for (const c of antigas) {
      const slugOriginal = c.slug.replace(/^antiga-/, '');
      if (jaRedirecionadas.has(slugOriginal)) continue;
      // produtos desta categoria e das suas filhas
      const filhas = antigas.filter((x) => x.parentId === c.id).map((x) => x.id);
      // conta os produtos em cada categoria nova e em todas as categorias acima dela
      const conta = new Map<string, number>();
      // pela família do Winmax de onde veio (não depende da categoria atual do produto, que já pode ser a nova)
      const meus = produtos.filter(
        (p) =>
          (c.winmaxFamilyId && familiasDe.get(p.id)!.includes(c.winmaxFamilyId)) ||
          p.categoryId === c.id ||
          (p.categoryId && filhas.includes(p.categoryId)),
      );
      meus.forEach((p) => {
        const d = destinoDe.get(p.id);
        if (d) (caminhoDe.get(d) ?? [d]).forEach((s) => conta.set(s, (conta.get(s) ?? 0) + 1));
      });
      // a categoria mais específica que reúne pelo menos 60% dos produtos (ex.: "Hardware" → "Informática")
      const candidatas = [...conta.entries()].filter(([, n]) => n >= Math.max(1, meus.length * 0.6));
      const melhor =
        candidatas.sort((a, b) => (caminhoDe.get(b[0])?.length ?? 0) - (caminhoDe.get(a[0])?.length ?? 0) || b[1] - a[1])[0]?.[0] ??
        // produtos muito espalhados: a categoria principal com mais produtos
        [...conta.entries()].filter(([s]) => caminhoDe.get(s)?.length === 1).sort((a, b) => b[1] - a[1])[0]?.[0];
      await this.prisma.categoryRedirect.create({ data: { fromSlug: slugOriginal, toSlug: melhor ?? '' } });
      redirecionamentos++;
    }

    // 2) Libertar slugs antigos que coincidem com os da árvore e desativar as antigas
    for (const c of antigas) {
      const data: { active?: boolean; slug?: string } = {};
      if (c.active) data.active = false;
      if (slugsArvore.has(c.slug)) data.slug = 'antiga-' + c.slug;
      if (Object.keys(data).length) await this.prisma.category.update({ where: { id: c.id }, data });
    }

    // 3) Criar/atualizar a árvore (a ordem do documento vira sortOrder; o estado ativo não é mexido)
    let criadas = 0;
    const gravar = async (nos: NoCategoria[], parentId: string | null) => {
      for (const [i, n] of nos.entries()) {
        const existente = await this.prisma.category.findUnique({ where: { slug: n.slug }, select: { id: true } });
        const dados = { name: n.nome, parentId, sortOrder: i + 1, arvore: true };
        const cat = existente
          ? await this.prisma.category.update({ where: { id: existente.id }, data: dados, select: { id: true } })
          : await this.prisma.category.create({ data: { ...dados, slug: n.slug, active: true }, select: { id: true } });
        if (!existente) criadas++;
        if (n.filhos?.length) await gravar(n.filhos, cat.id);
      }
    };
    await gravar(ARVORE_SITE, null);
    this.ids.em = 0;

    // 4) Classificar os produtos do Winmax (exceto os corrigidos à mão)
    let mudados = 0;
    for (const p of produtos) {
      if (p.categoryManual) continue;
      const slug = destinoDe.get(p.id);
      const id = slug ? await this.idDe(slug) : null;
      if (id && id !== p.categoryId) {
        await this.prisma.product.update({ where: { id: p.id }, data: { categoryId: id } });
        mudados++;
      }
    }
    if (criadas || redirecionamentos || mudados) {
      this.log.log(`Árvore aplicada: ${criadas} categorias criadas, ${redirecionamentos} endereços antigos redirecionados, ${mudados} produtos reclassificados.`);
    }
    return { criadas, redirecionamentos, mudados };
  }
}
