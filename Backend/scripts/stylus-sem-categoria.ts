/** Agrupa os produtos da Stylus que o classificador não consegue arrumar (para decidir com a 100 bytes). */
import { readFileSync } from 'fs';
import { classificar } from '../src/categories/classificador';

const s = (JSON.parse(readFileSync(process.argv[2], 'utf8')) as any[]).filter(
  (x) => x.IsActive && Number(x.ProductPrice) > 0 && Number(x.QuantityAvailable) > 0,
);
const sem = s.filter((p) => !classificar(p.ProductDesignation, [p.Familias?.Group, p.Familias?.Family, p.Familias?.SubFamily].filter(Boolean)).slug);
const g = new Map<string, { n: number; ex: string }>();
for (const p of sem) {
  const k = p.Familias?.Group && p.Familias.Group !== 'N/A' ? `${p.Familias.Group} > ${p.Familias.Family}` : `(sem família) marca ${String(p.Marca?.Brand || '?').toUpperCase()}`;
  const v = g.get(k) || { n: 0, ex: p.ProductDesignation };
  v.n++;
  g.set(k, v);
}
console.log('total sem categoria:', sem.length);
[...g.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 30).forEach(([k, v]) => console.log(String(v.n).padStart(4), k, '| ex.:', v.ex));
