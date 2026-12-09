import { Injectable, Logger } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';
import sharp from 'sharp';
import { R2Service } from './r2.service';

const PREFIXO = 'marca/';

/**
 * Marca d'água das fotos dos produtos: o logo da 100 bytes, pequeno, no canto
 * inferior direito.
 *
 * A foto original fica intacta no R2; a versão com logo é guardada ao lado, em
 * "marca/<chave original>". O site mostra a versão com logo e o feed do Google
 * usa a original, porque o Google Shopping recusa fotos com logos.
 */
@Injectable()
export class MarcaAguaService {
  private readonly log = new Logger('MarcaAgua');
  private logo: Buffer | null = null;

  constructor(private readonly r2: R2Service) {}

  /** Chave da versão com logo */
  static chave(original: string) {
    return PREFIXO + original;
  }

  /** Chave da foto original (sem logo), a partir de qualquer uma das duas */
  static original(key: string) {
    return key.startsWith(PREFIXO) ? key.slice(PREFIXO.length) : key;
  }

  private logotipo() {
    // assets/ fica na raiz do Backend (dist/r2 e src/r2 estão ambos a dois níveis)
    this.logo ??= readFileSync(join(__dirname, '..', '..', 'assets', 'marca-agua.png'));
    return this.logo;
  }

  /** Aplica o logo a uma imagem e devolve-a em WebP */
  async aplicar(imagem: Buffer): Promise<Buffer> {
    const base = sharp(imagem, { failOn: 'none' }).rotate();
    const { width = 0, height = 0 } = await base.metadata();
    if (!width || !height) throw new Error('imagem sem dimensões');
    const lado = Math.max(width, height);
    const margem = Math.round(lado * 0.025);
    const logo = await sharp(this.logotipo())
      .resize({ width: Math.max(60, Math.round(lado * 0.16)) })
      .png()
      .toBuffer();
    const { width: lw = 0, height: lh = 0 } = await sharp(logo).metadata();
    return base
      .flatten({ background: '#ffffff' })
      .composite([{ input: logo, left: Math.max(0, width - lw - margem), top: Math.max(0, height - lh - margem) }])
      .webp({ quality: 84 })
      .toBuffer();
  }

  /**
   * Cria no R2 a versão com logo de uma foto que já lá está.
   * Devolve a chave nova, ou null se não foi possível (o site usa então a original).
   */
  async criar(original: string): Promise<string | null> {
    try {
      const res = await fetch(this.r2.publicUrl(original), { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const marcada = await this.aplicar(Buffer.from(await res.arrayBuffer()));
      const key = MarcaAguaService.chave(original);
      await this.r2.upload(key, marcada, 'image/webp');
      return key;
    } catch (e: any) {
      this.log.warn(`Marca d'água falhou em ${original}: ${e?.message ?? e}`);
      return null;
    }
  }
}
