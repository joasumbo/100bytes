/** Mostra os produtos da Stylus classificados numa categoria (ajuda a afinar as regras).
 *  npx ts-node --transpile-only scripts/ver-categoria.ts <stylus.json> <slug> [max] */
import { readFileSync } from 'fs';
import { classificar } from '../src/categories/classificador';

const [ficheiro, slug, max] = process.argv.slice(2);
const s = (JSON.parse(readFileSync(ficheiro, 'utf8')) as any[]).filter((x) => x.IsActive && Number(x.ProductPrice) > 0 && Number(x.QuantityAvailable) > 0);
const l = s.filter((p) => classificar(p.ProductDesignation, [p.Familias?.Group, p.Familias?.Family, p.Familias?.SubFamily].filter(Boolean)).slug === slug);
console.log(`${slug}: ${l.length}`);
l.slice(0, Number(max) || 25).forEach((p) => console.log(' -', p.ProductDesignation, '|', [p.Familias?.Family, p.Familias?.SubFamily].join(' > ')));
