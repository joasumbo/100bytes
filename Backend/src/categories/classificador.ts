/**
 * Classifica um produto numa categoria final da árvore do site (arvore-site.ts).
 *
 * 1.º pelo nome do produto (regras por palavras, por ordem: a primeira que bate ganha);
 * 2.º pela família de origem (Winmax ou Stylus), quando o nome não chega;
 * Sem correspondência → null (fica para decidir à mão no admin).
 *
 * As famílias do Winmax estão misturadas (ex.: a família "Scanner" tem uma workstation),
 * por isso o nome tem prioridade.
 */

export function normalizar(t: string) {
  return (t || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9.+/ -]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** [expressão sobre o nome normalizado, slug da categoria final] — a ordem importa */
/** Produtos que não entram no site (grandes eletrodomésticos: logística demasiado complexa) */
export const EXCLUIDO = 'excluido';

export const REGRAS_NOME: [RegExp, string][] = [
  [/^gd\b|\barca\b|\bfrigorifico|\bcombinado\b|\bcongelador\b|\bexaustor\b|\bplaca\b.*\b(gas|inducao|vitroceramica|eletrica|electrica)\b|\bforno\b.*\b(encastrar|encastre|b-in)\b|\bmaquina de lavar\b|\bmaquina de secar\b|\bar condicionado\b|\bfogao\b|\bgarrafeira\b/, EXCLUIDO],
  // Subcategorias acrescentadas para o catálogo completo (antes das genéricas)
  [/\bmod ddr|\bddr[345]\b|\bsodimm\b|\bdimm\b|\bmemoria ram\b|\bprocessador\b|\bplaca grafica\b|\bmotherboard\b|\bboard\b/, 'memorias-e-componentes'],
  [/\binverter\b|\bmodulo (de )?potencia\b|\bmodulo de comutacao\b|\bgancho telhado\b|\bperfil pal\b|\bsapata\b|\bfixador\b.*\bpv\b|\bfiltro sinusoidal\b|\bparafuso\b|\bporca\b|\banilha\b|\bperno\b|\bplaca ajuste\b|\bpeca ligacao\b/, 'energia-solar'],
  [/^fe\b|\bfellowes\b|\bplastific/, 'material-de-escritorio'],
  [/\bfiltro\b.*\bfrig|\bpastilha\b.*\b(descalcific|limpeza)/, 'eletrodomesticos'],
  [/\belectrobomba\b|\beletrobomba\b|\bcontra falanges\b/, 'bombas-de-agua'],
  [/\bmc4\b|\bdescarregador\b.*\bdc\b|\bspd\b/, 'energia-solar'],
  [/\bpatch pannel\b/, 'rack-e-acessorios'],
  [/\bcisco\b.*\b(voice|callmanager|8832|fxo)\b/, 'telefones-fixos'],
  [/\bsaco viagem\b/, 'bolsas-e-mochilas'],
  [/\btubo termoretratil|\btubo termorectratil|\buniao de cobre\b|\bponteira isolada\b|\bquadro arranque\b|\btubo flexivel\b/, 'material-eletrico'],
  [/\bflat panel\b/, 'monitores'],
  [/\bponto de consolidacao\b/, 'cabos-de-rede'],
  [/\bbloco tom/, 'ups'],
  [/\btrolley\b|\bbolsa\b|\bmochila\b|\bpasta (para|p\/) portatil\b|\bsleeve\b|\btoploading\b|\btopload\b/, 'bolsas-e-mochilas'],
  [/\bchaves? de fendas?\b|\bkit\b.*\bpecas\b|\bferramenta|\balicate\b|\bcrimpador\b|\btestador\b/, 'ferramentas'],
  [/\bradio\b.*\bcomunicacao\b|\bwalkie\b|\bbaofeng\b|\bmotorola talkabout\b/, 'radios-de-comunicacao'],
  [/^tv\b|\btelevisor\b|\bsmart tv\b|\bsuporte (de )?tv\b|\bsuporte tv\b/, 'tv-e-suportes'],
  [/\bsolar\b|\bmppt\b|\binversor\b|\bpainel fotovoltaico\b|\bfusionsolar\b|\bfotovoltaic/, 'energia-solar'],
  [/\bbomba\b|\bcaprari\b|\blorentz\b|\bpressostato\b|\bsubmersivel\b/, 'bombas-de-agua'],
  [/^leg\b|\blegrand\b|\bhager\b|\bdisjuntor\b|\bdiferencial\b|\binterruptor\b|\bcalha\b.*\bdlp\b|\bdlp\b|\bcaixa (de )?(embutir|encastrar|saliente|chao)\b|\bobturador\b|\bmosaic\b|\bquadro electrico\b|\bposte\b|\bluminaria\b/, 'material-eletrico'],
  [/\bcentral de alarme\b|\balarme\b|\bsirene\b|\bfechadura\b|\bcatraca\b|\bcontrolo de acesso\b|\bcontrole de acesso\b|\bbiometric/, 'alarmes-e-controlo-de-acessos'],
  [/\bfita led\b|\blampada\b|\byeelight\b|\bsmart home\b|\bsensor\b|\btomada inteligente\b/, 'casa-inteligente'],
  [/^hpe ar\b/, 'rack-e-acessorios'],
  [/\bsecador\b|\baparador\b|\bmaquina de barbear\b|\bbarbear\b|\bescova de dentes\b|\bescovas de dentes\b|\bdepiladora\b|\bbalanca\b/, 'beleza-e-cuidado-pessoal'],
  [/^gd\b|^pd\b|\barca\b|\bfrigorifico\b|\bexaustor\b|\bplaca\b.*\b(gas|inducao|vitroceramica)\b|\bforno\b|\bmicro-?ondas\b|\bmaquina de lavar\b|\bfritadeira\b|\bbatedeira\b|\bvarinha\b|\baspirador\b|\bventoinha\b|\bpurificador\b|\bar condicionado\b|\bchaleira\b|\btorradeira\b|\bliquidificadora\b|\bferro de engomar\b/, 'eletrodomesticos'],
  [/^hpe\b.*\b(gb|tb|pc4|pc3|sas|sata|hdd|ssd|psu|power supply|fan|kit)\b/, 'servidores'],
  [/\blfd\b|\bdisplay profissional\b|\bvideowall\b/, 'monitores'],
  [/\bsuporte de parede\b|\bsuporte\b.*\b(camara|camera|dome|bullet)\b/, 'camaras-de-seguranca'],
  // Cabos (antes de tudo o resto, porque "cabo ... ups" ou "cabo ... sas" não são UPS nem servidores)
  [/\bcabo( de)? rede\b|\bcat ?5e?\b|\bcat ?6a?\b|\bcat ?7\b|\butp\b/, 'cabos-de-rede'],
  [/\bfibra\b|\bsfp\b|\bpatch ?cord .*fibra\b|\bfusao\b|^fo\b/, 'fibra-otica'],
  [/^cabo|\bcabos?\b|\bcable\b/, 'adaptadores-e-cabos'],
  // Abreviaturas da Stylus: "SW MS" = software Microsoft, "HPE AR" = acessórios de rack
  [/\bkaspersky\b/, 'licencas-kaspersky'],
  [/^sw\b.*\b(ms|microsoft|win|windows|office)\b/, 'licencas-microsoft'],
  [/^sw\b/, 'software-pc'],
  [/^hpe ar\b|\bpainel lateral\b/, 'rack-e-acessorios'],
  [/\bpigtails?\b/, 'fibra-otica'],
  [/\bcatalyst\b|\bcomutador de rede\b/, 'switches-de-rede'],
  [/\bdl ?3[68]0\b|\bml ?(30|35)0\b|\bcto chassis\b/, 'servidores'],
  [/\bin-?ear\b/, 'auriculares'],
  [/^adapt\b/, 'adaptadores-e-cabos'],
  [/^\.?me\b|\bmarcador\b|\bmarc\.? /, 'material-de-escritorio'],
  // Peças de impressora (bandejas, correias, agrafos, kits de acessórios)
  [/\bbandeja\b|\bcarriage\b|\bstaple\b|\bagrafos\b|\battachment kit\b|\bgear\b/, 'tinteiros-e-toners'],

  // Redes
  [/\barmario\b|\bbastidor\b|\brack\b|\bcalha\b|\bpatch ?panel\b/, 'rack-e-acessorios'],
  [/\brepetidor\b|\brange ext|\bextensor\b|\bmesh\b/, 'repetidores-de-sinal'],
  [/\bmifi\b|\bmodem 4g\b|\brouter 4g\b|\b4g lte\b|\bhotspot\b/, 'internet-portatil'],
  [/\brouter\b/, 'routers'],
  [/\bac+ess point\b|\b^ap\b|\bap wifi\b|\bantena\b|\bcontroladora\b|\bomada\b.*\b(eap|oc200)\b|\bunifi\b|\buap\b/, 'access-points'],
  [/\bhub\b|\bdocking\b|\bdock\b/, 'adaptadores-e-cabos'],
  [/\bswitch\b/, 'switches-de-rede'],
  [/\b(adaptador|conversor|placa)\b.*\b(rj45|gigabit|ethernet|lan|poe|wifi|wireless|rede)\b|\bsplitter poe\b|\bpoe splitter\b|\binjetor poe\b/, 'adaptadores-de-rede'],
  [/\badaptador\b|\bconversor\b/, 'adaptadores-e-cabos'],

  // Impressão (antes dos computadores: "E-AIO" é uma impressora). A Stylus abrevia: TO = toner, TH = tinteiro, PH = cabeça
  [/\bimpressora\b.*\betiqueta|\blabel printer\b/, 'impressoras-de-etiquetas'],
  [/\bimpressora\b.*\btermica\b|\btermica\b.*\bimpressora\b/, 'impressoras-termicas'],
  [/\bcabeca de impressao\b|^\.?(to|th|ph)\b|\bdeveloper\b|\bfusor\b|\bkit\b.*\b(manutencao|maintenance|roller|transfer|imagem|adf|pm kit|separation|seperation|residuos)\b/, 'tinteiros-e-toners'],
  [/\bimpressora\b|\bmultifuncoes\b|\bmultifuncional\b|\bprinter\b|\bplotter\b|\bdesignjet\b|\blaserjet\b|\bdeskjet\b|\bofficejet\b/, 'impressoras'],
  [/\btoner\b|\btinteiro\b|\bcartucho\b|\btinta\b|\bdrum\b|\btambor\b|\bink\b/, 'tinteiros-e-toners'],

  // Computadores e servidores
  [/\ball ?in ?one\b|\baio\b/, 'all-in-one'],
  [/\bservidor\b|\bserver\b|\bpoweredge\b|\bproliant\b|\bthinksystem\b/, 'servidores'],
  [/\bqnap\b|\bsynology\b|\bnas\b|\bstorage\b|\btape\b|\blto\b|\bultrium\b/, 'nas-storage'],
  [/\bwork ?station\b|\bdesktop\b|\bcpu\b|\btower\b|\bmini ?pc\b|\bthinkcentre\b|\bprodesk\b|\boptiplex\b/, 'desktops'],
  [/\bportatil\b|\blaptop\b|\bnotebook\b|\bthinkpad\b|\belitebook\b|\bprobook\b|\bideapad\b|\bvivobook\b|\bmacbook\b|\blatitude\b|\bvostro\b|\binspiron\b/, 'computadores-portateis'],
  [/\bmonitor\b/, 'monitores'],
  [/\bcapa\b.*\btablet\b|\btablet\b.*\bcapa\b/, 'acessorios-tablets'],
  [/\btablet\b|\bipad\b|\bgalaxy tab\b/, 'tablets'],

  // Periféricos
  [/\bteclado\b|\bmouse\b|\brato\b|\bkeyboard\b/, 'teclados-e-ratos'],
  [/\bwebcam\b/, 'webcams'],
  [/\bcarregador\b|\bcharger\b|\bfonte de alimentacao\b/, 'carregadores'],
  [/\bpendrive\b|\bpen drive\b|\bdisco\b|\bssd\b|\bhdd\b|\bcaixa ext|\bcaixa hdd\b|\bcartao de memoria\b|\bmicro ?sd\b/, 'armazenamento'],
  [/\bmicrosoft\b|\boffice\b|\bwindows\b/, 'licencas-microsoft'],
  [/\bkaspersky\b/, 'licencas-kaspersky'],
  [/\bsoftware\b|\bantivirus\b|\blicenca\b/, 'software-pc'],

  // Soluções empresariais
  [/\brolo\b.*\btermico\b|\bpapel termico\b/, 'rolos-termicos'],
  [/\bpapel\b|\bresma\b/, 'papel'],
  [/\bgaveta\b/, 'gaveta-de-numerario'],
  [/\bleitor\b|\bscanner codigo\b|\bcodigo de barras\b|\bbarcode\b/, 'leitores-de-codigo-de-barras'],
  [/\bpos\b|\btpa\b|\bterminal\b/, 'pos-terminais'],
  [/\betiqueta/, 'etiquetas'],
  [/\bvideoconferencia\b|\bvideo conferencia\b|\brally\b|\bconference\b|\bpainel interac?tivo\b/, 'videoconferencia'],
  [/\bcentral telefonica\b|\btelefone\b|\bvoip\b|\bpbx\b|\bip phone\b|\bdect\b/, 'telefones-fixos'],

  // Áudio (antes da energia: "coluna c/ bateria" é uma coluna)
  [/\bsoundbar\b|\bbarra de som\b/, 'soundbars'],
  [/\bcoluna\b|\bspeaker\b|\bparty ?box\b/, 'colunas'],
  [/\bheadset\b|\bauscultador\b|\bheadphone\b/, 'auscultadores'],
  [/\bauricular\b|\bearbuds?\b|\bairpods?\b|\bbuds\b/, 'auriculares'],
  [/\bmicrofone\b/, 'microfones'],

  // Energia
  [/\bbateria\b|\bpilha\b|\bpower ?bank\b/, 'pilhas-e-baterias'],
  [/\bups\b|\bestabilizador\b|\bbloco tomadas\b|\bregua\b|\bfiltro de linha\b/, 'ups'],

  // Telemóveis
  [/\bsmartwatch\b|\brelogio\b|\bsmart band\b|\bwatch\b/, 'smartwatches'],
  [/\bcapa\b|\bpelicula\b|\bsuporte (de )?telemovel\b/, 'acessorios-de-telemovel'],
  [/\btelemovel\b|\bsmartphone\b|\biphone\b|\bgalaxy\b|\bredmi\b/, 'telemoveis-e-smartphones'],

  // Segurança (casa)
  [/\bintercom\b|\bvideo ?porteiro\b|\bvideoporteiro\b/, 'videoporteiro'],
  [/\bcamara\b|\bcamera\b|\bcctv\b|\bdvr\b|\bnvr\b|\bbullet\b|\bdome\b|\bhikvision\b|\bhikivision\b/, 'camaras-de-seguranca'],

  // Outros
  [/\bconsola\b|\bplaystation\b|\bps5\b|\bxbox\b|\bnintendo\b|\bcomando\b|\bgaming\b/, 'jogos-consolas-e-entretenimento'],
  [/\bcalculadora\b/, 'calculadoras'],
  [/\bsaco\b.*\boferta\b|\bsaco de oferta\b/, 'sacos-de-oferta'],
  [/\bcdr?\b|\bdvd\b|\bcaneta\b|\bagrafador\b|\bpasta\b|\bcaderno\b|\bplastificadora\b|\bdestruidora\b/, 'material-de-escritorio'],
];

/** Família de origem (nomes normalizados, do mais específico ao mais geral) → categoria */
export const REGRAS_FAMILIA: [RegExp, string][] = [
  [/grandes electrodomesticos|grandes eletrodomesticos/, EXCLUIDO],
  [/bolsas|mochilas/, 'bolsas-e-mochilas'],
  [/chaves|ferramenta/, 'ferramentas'],
  [/radio comunicacao/, 'radios-de-comunicacao'],
  [/tv|televis/, 'tv-e-suportes'],
  [/renovave|solar/, 'energia-solar'],
  [/electrodomesticos|eletrodomesticos/, 'eletrodomesticos'],
  [/casa inteligente|iluminacao/, 'casa-inteligente'],
  [/beleza|saude|cuidado|higiene/, 'beleza-e-cuidado-pessoal'],
  [/veiculos eletricos|veiculos electricos|desporto/, 'jogos-consolas-e-entretenimento'],
  [/software|antivirus/, 'software-pc'],
  [/alarme|deteccao|controle de acesso|controlo de acesso|seguranca electr|seguranca eletr/, 'camaras-de-seguranca'],
  [/jogos|consolas/, 'jogos-consolas-e-entretenimento'],
  [/bases|apoios|tapetes/, 'teclados-e-ratos'],
  [/transformadores/, 'carregadores'],
  [/rede|internet|switch/, 'switches-de-rede'],
  [/access point|acess point/, 'access-points'],
  [/router/, 'routers'],
  [/bastidor|armario/, 'rack-e-acessorios'],
  [/monitor/, 'monitores'],
  [/all in one/, 'all-in-one'],
  [/desktop/, 'desktops'],
  [/portateis|portatil/, 'computadores-portateis'],
  [/armazenamento|disco/, 'armazenamento'],
  [/teclado|rato/, 'teclados-e-ratos'],
  [/impressora|impressao/, 'impressoras'],
  [/consumivel|toner|tinteiro/, 'tinteiros-e-toners'],
  [/cablagem|cabo/, 'adaptadores-e-cabos'],
  [/colunas/, 'colunas'],
  [/auscultador/, 'auscultadores'],
  [/conferencia/, 'videoconferencia'],
  [/central telefonica|telefone/, 'telefones-fixos'],
  [/video porteiro|videoporteiro/, 'videoporteiro'],
  [/camera|cctv/, 'camaras-de-seguranca'],
  [/smartphone|telemove/, 'telemoveis-e-smartphones'],
  [/acessorios mobile/, 'acessorios-de-telemovel'],
  [/tablet/, 'tablets'],
  [/energia|ups/, 'ups'],
  [/escrita|material de escritorio|papelaria/, 'material-de-escritorio'],
];

export type Classificacao = { slug: string | null; motivo: 'nome' | 'familia' | 'sem' };

/** @param familias caminho da família de origem, do geral para o específico (ex.: ["Hardware","Monitor","21/24"]) */
export function classificar(nome: string, familias: string[] = []): Classificacao {
  const n = normalizar(nome);
  for (const [re, slug] of REGRAS_NOME) if (re.test(n)) return { slug, motivo: 'nome' };
  // família: do nível mais específico para o mais geral
  for (const f of [...familias].reverse().map(normalizar)) {
    if (!f || /^(n\/a|fn\/a|sub n\/a|diversos)$/.test(f)) continue;
    for (const [re, slug] of REGRAS_FAMILIA) if (re.test(f)) return { slug, motivo: 'familia' };
  }
  // nunca deixar um produto sem categoria
  return { slug: 'diversos', motivo: 'sem' };
}
