/** Testa a classificação de nomes soltos: npx ts-node --transpile-only scripts/testar-nome.ts "nome 1" "nome 2" */
import { classificar, normalizar, REGRAS_NOME } from '../src/categories/classificador';
for (const n of process.argv.slice(2)) {
  const r = classificar(n);
  const regra = REGRAS_NOME.find(([re]) => re.test(normalizar(n)));
  console.log(`${n} → ${r.slug} (${r.motivo})${regra ? '  regra: ' + regra[0].source.slice(0, 70) : ''}`);
}
