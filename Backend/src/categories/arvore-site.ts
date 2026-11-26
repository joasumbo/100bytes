/**
 * Árvore de categorias do site, definida pela 100 bytes
 * ("Categorias - Website 100 Bytes.pdf", recebido a 2026-11-23).
 *
 * É independente das famílias do Winmax e da Stylus: os produtos são
 * classificados nestas categorias pelo classificador (classificador.ts).
 */
export type NoCategoria = { nome: string; slug: string; filhos?: NoCategoria[] };

export const ARVORE_SITE: NoCategoria[] = [
  {
    nome: 'Informática',
    slug: 'informatica',
    filhos: [
      {
        nome: 'Computadores',
        slug: 'computadores',
        filhos: [
          { nome: 'Computadores Portáteis', slug: 'computadores-portateis' },
          { nome: 'Desktops', slug: 'desktops' },
          { nome: 'All-in-one', slug: 'all-in-one' },
        ],
      },
      // No documento "Monitores" tem uma só subcategoria com o mesmo nome: fica como categoria final
      { nome: 'Monitores', slug: 'monitores' },
      {
        nome: 'Tablets',
        slug: 'tablets-e-acessorios',
        filhos: [
          { nome: 'Tablets', slug: 'tablets' },
          { nome: 'Acessórios Tablets', slug: 'acessorios-tablets' },
        ],
      },
      {
        nome: 'Acessórios e Periféricos',
        slug: 'acessorios-e-perifericos',
        filhos: [
          { nome: 'Teclados e Ratos', slug: 'teclados-e-ratos' },
          { nome: 'Webcams', slug: 'webcams' },
          { nome: 'Adaptadores e Cabos', slug: 'adaptadores-e-cabos' },
          { nome: 'Carregadores', slug: 'carregadores' },
          { nome: 'Armazenamento (Discos Externos)', slug: 'armazenamento' },
          { nome: 'Software PC', slug: 'software-pc' },
          // acrescentada (não está no documento): bolsas e mochilas de portátil
          { nome: 'Bolsas e Mochilas', slug: 'bolsas-e-mochilas' },
          { nome: 'Ferramentas', slug: 'ferramentas' },
          { nome: 'Memórias e Componentes', slug: 'memorias-e-componentes' },
        ],
      },
      {
        nome: 'Servidores e Storage',
        slug: 'servidores-e-storage',
        filhos: [
          { nome: 'Servidores', slug: 'servidores' },
          { nome: 'NAS / Storage', slug: 'nas-storage' },
        ],
      },
    ],
  },
  {
    nome: 'Telemóveis e Smartwatches',
    slug: 'telemoveis-e-smartwatches',
    filhos: [
      { nome: 'Telemóveis e Smartphones', slug: 'telemoveis-e-smartphones' },
      { nome: 'Acessórios de Telemóvel', slug: 'acessorios-de-telemovel' },
      { nome: 'Smartwatches', slug: 'smartwatches' },
      { nome: 'Internet Portátil', slug: 'internet-portatil' },
    ],
  },
  {
    nome: 'Áudio e Som',
    slug: 'audio-e-som',
    filhos: [
      { nome: 'Colunas', slug: 'colunas' },
      { nome: 'Auscultadores', slug: 'auscultadores' },
      { nome: 'Auriculares', slug: 'auriculares' },
      { nome: 'Microfones', slug: 'microfones' },
      { nome: 'Soundbars', slug: 'soundbars' },
      // acrescentada: televisores e suportes
      { nome: 'TV e Suportes', slug: 'tv-e-suportes' },
    ],
  },
  {
    nome: 'Impressão',
    slug: 'impressao',
    filhos: [
      { nome: 'Impressoras', slug: 'impressoras' },
      { nome: 'Tinteiros e Toners', slug: 'tinteiros-e-toners' },
      { nome: 'Papel', slug: 'papel' },
      { nome: 'Impressoras de Etiquetas', slug: 'impressoras-de-etiquetas' },
    ],
  },
  {
    nome: 'Energia',
    slug: 'energia',
    filhos: [
      { nome: 'UPS', slug: 'ups' },
      { nome: 'Pilhas e Baterias', slug: 'pilhas-e-baterias' },
      // acrescentadas: catálogo da Stylus
      { nome: 'Energia Solar', slug: 'energia-solar' },
      { nome: 'Material Elétrico', slug: 'material-eletrico' },
      { nome: 'Bombas de Água', slug: 'bombas-de-agua' },
    ],
  },
  {
    nome: 'Internet e Redes',
    slug: 'internet-e-redes',
    filhos: [
      { nome: 'Routers', slug: 'routers' },
      { nome: 'Access Points', slug: 'access-points' },
      { nome: 'Repetidores de Sinal', slug: 'repetidores-de-sinal' },
      { nome: 'Switches de Rede', slug: 'switches-de-rede' },
      { nome: 'Adaptadores de Rede', slug: 'adaptadores-de-rede' },
      { nome: 'Cabos de Rede', slug: 'cabos-de-rede' },
      { nome: 'Rack e Acessórios', slug: 'rack-e-acessorios' },
      { nome: 'Equipamentos de Fibra Ótica', slug: 'fibra-otica' },
    ],
  },
  { nome: 'Jogos, Consolas e Entretenimento', slug: 'jogos-consolas-e-entretenimento' },
  {
    nome: 'Licenças',
    slug: 'licencas',
    filhos: [
      { nome: 'Microsoft', slug: 'licencas-microsoft' },
      { nome: 'Kaspersky', slug: 'licencas-kaspersky' },
    ],
  },
  {
    nome: 'Casa',
    slug: 'casa',
    filhos: [
      { nome: 'Câmaras de Segurança', slug: 'camaras-de-seguranca' },
      { nome: 'Videoporteiro', slug: 'videoporteiro' },
      // acrescentadas: catálogo da Stylus
      { nome: 'Alarmes e Controlo de Acessos', slug: 'alarmes-e-controlo-de-acessos' },
      // só pequenos: os grandes eletrodomésticos ficam fora do site (decisão da 100 bytes, 26/11/2026)
      { nome: 'Pequenos Eletrodomésticos', slug: 'eletrodomesticos' },
      { nome: 'Casa Inteligente e Iluminação', slug: 'casa-inteligente' },
      { nome: 'Beleza e Cuidado Pessoal', slug: 'beleza-e-cuidado-pessoal' },
    ],
  },
  {
    nome: 'Soluções Empresariais',
    slug: 'solucoes-empresariais',
    filhos: [
      { nome: 'Telefones Fixos', slug: 'telefones-fixos' },
      { nome: 'Videoconferência', slug: 'videoconferencia' },
      { nome: 'Impressoras Térmicas', slug: 'impressoras-termicas' },
      { nome: 'Gaveta de Numerário', slug: 'gaveta-de-numerario' },
      { nome: 'Leitores de Código de Barras', slug: 'leitores-de-codigo-de-barras' },
      { nome: 'POS / Terminais', slug: 'pos-terminais' },
      { nome: 'Rolos Térmicos', slug: 'rolos-termicos' },
      { nome: 'Etiquetas', slug: 'etiquetas' },
      // acrescentada: rádios de comunicação (walkie-talkies)
      { nome: 'Rádios de Comunicação', slug: 'radios-de-comunicacao' },
    ],
  },
  {
    nome: 'Outras Categorias',
    slug: 'outras-categorias',
    filhos: [
      { nome: 'Calculadoras', slug: 'calculadoras' },
      { nome: 'Sacos de Oferta', slug: 'sacos-de-oferta' },
      { nome: 'Material de Escritório', slug: 'material-de-escritorio' },
      // acrescentada: tudo o que não cabe noutra categoria (nunca fica produto sem categoria)
      { nome: 'Diversos', slug: 'diversos' },
    ],
  },
];

/** Todas as categorias finais (onde ficam os produtos), por slug */
export function folhas(arvore = ARVORE_SITE): Map<string, { nome: string; caminho: string[] }> {
  const m = new Map<string, { nome: string; caminho: string[] }>();
  const andar = (nos: NoCategoria[], caminho: string[]) =>
    nos.forEach((n) => (n.filhos?.length ? andar(n.filhos, [...caminho, n.nome]) : m.set(n.slug, { nome: n.nome, caminho: [...caminho, n.nome] })));
  andar(arvore, []);
  return m;
}
