/**
 * Simulação (não altera nada): classifica os produtos do Winmax e o catálogo da Stylus
 * na árvore nova de categorias e escreve um relatório.
 *
 *   npx ts-node scripts/simular-categorias.ts [ficheiro-stylus.json] > relatorio.md
 */
import 'dotenv/config';
import { readFileSync } from 'fs';
import { Client } from 'pg';
import { ARVORE_SITE, folhas } from '../src/categories/arvore-site';
import { classificar } from '../src/categories/classificador';

async function main() {
  const c = new Client({ connectionString: process.env.DATABASE_URL!.replace('?schema=public', '') });
  await c.connect();
  const fam = new Map<string, string>((await c.query('select id, name from winmax_families')).rows.map((r) => [r.id, r.name]));
  const prods = (
    await c.query(`select p.name, p.active, w."familyCode" f1, w."subFamilyCode" f2, w."subSubFamilyCode" f3
                     from products p join winmax_articles w on w.code = p."winmaxCode"`)
  ).rows;
  await c.end();

  const F = folhas();
  type Linha = { nome: string; origem: string; familia: string; motivo: string };
  const por = new Map<string, Linha[]>();
  const add = (slug: string | null, l: Linha) => {
    const k = slug ?? '__sem__';
    if (!por.has(k)) por.set(k, []);
    por.get(k)!.push(l);
  };

  for (const p of prods) {
    const k = [p.f1, p.f2, p.f3].filter(Boolean);
    const ids = [k[0], k.slice(0, 2).join('.'), k.join('.')].filter((v, i, a) => v && a.indexOf(v) === i);
    const caminho = ids.map((i) => fam.get(i) ?? '').filter(Boolean);
    const r = classificar(p.name, caminho);
    add(r.slug, { nome: p.name + (p.active ? '' : ' (oculto)'), origem: 'Winmax', familia: caminho.join(' > '), motivo: r.motivo });
  }

  const ficheiro = process.argv[2];
  let nStylus = 0;
  if (ficheiro) {
    const s = JSON.parse(readFileSync(ficheiro, 'utf8')) as any[];
    for (const p of s.filter((x) => x.IsActive && Number(x.ProductPrice) > 0 && Number(x.QuantityAvailable) > 0)) {
      nStylus++;
      const caminho = [p.Familias?.Group, p.Familias?.Family, p.Familias?.SubFamily].filter(Boolean);
      const r = classificar(p.ProductDesignation, caminho);
      add(r.slug, { nome: p.ProductDesignation, origem: 'Stylus', familia: caminho.join(' > '), motivo: r.motivo });
    }
  }

  // Relatório
  const linhas: string[] = [];
  const conta = (slug: string, o: string) => (por.get(slug) ?? []).filter((l) => l.origem === o).length;
  linhas.push(`# Simulação da árvore nova de categorias\n`);
  linhas.push(`Produtos Winmax: ${prods.length} | Produtos Stylus (com preço e stock): ${nStylus}\n`);
  linhas.push('| Categoria | Winmax | Stylus |\n| --- | ---: | ---: |');
  const andar = (nos: typeof ARVORE_SITE, prefixo: string) =>
    nos.forEach((n) => {
      if (n.filhos?.length) {
        linhas.push(`| **${prefixo}${n.nome}** | | |`);
        andar(n.filhos, prefixo + '— ');
      } else linhas.push(`| ${prefixo}${n.nome} | ${conta(n.slug, 'Winmax') || ''} | ${conta(n.slug, 'Stylus') || ''} |`);
    });
  andar(ARVORE_SITE, '');
  linhas.push(`| **Sem categoria** | ${conta('__sem__', 'Winmax')} | ${conta('__sem__', 'Stylus')} |\n`);

  linhas.push('## Winmax: produto por categoria\n');
  for (const [slug, info] of F) {
    const l = (por.get(slug) ?? []).filter((x) => x.origem === 'Winmax');
    if (!l.length) continue;
    linhas.push(`### ${info.caminho.join(' › ')} (${l.length})`);
    l.forEach((x) => linhas.push(`- ${x.nome}  _[${x.motivo === 'nome' ? 'pelo nome' : 'pela família: ' + x.familia}]_`));
    linhas.push('');
  }
  const semW = (por.get('__sem__') ?? []).filter((x) => x.origem === 'Winmax');
  linhas.push(`## Winmax sem categoria (${semW.length})\n`);
  semW.forEach((x) => linhas.push(`- ${x.nome} — família: ${x.familia || '-'}`));

  const semS = (por.get('__sem__') ?? []).filter((x) => x.origem === 'Stylus');
  if (semS.length) {
    linhas.push(`\n## Stylus sem categoria (${semS.length}) — por família de origem\n`);
    const g = new Map<string, number>();
    semS.forEach((x) => g.set(x.familia, (g.get(x.familia) ?? 0) + 1));
    [...g.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).forEach(([f, n]) => linhas.push(`- ${f}: ${n}`));
    linhas.push('\nExemplos:');
    semS.slice(0, 40).forEach((x) => linhas.push(`- ${x.nome} — ${x.familia}`));
  }
  console.log(linhas.join('\n'));
}
main();
