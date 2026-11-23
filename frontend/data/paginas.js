/**
 * Conteúdo das páginas institucionais (coluna "Empresa" do footer).
 * Renderizado por `views/pagina-info.ejs`. Segue a tipografia do template Electro.
 * Fonte: pasta OneDrive "informacoes" fornecida pelo cliente. Termos e Privacidade: versão completa recebida a 2026-11-23.
 */

const SEDE_TEL = "+244 946 920 882";
const LOJA1_TEL = "+244 928 499 325";
const EMAIL = "geral@100bytes.co.ao";
const tel = (t) => t.replace(/\s/g, "");

const paginas = {
  // ─────────────────────────────────────────── SOBRE NÓS ───────────────
  "sobre-nos": {
    titulo: "Sobre Nós",
    subtitulo: "Desde 2020 a trabalhar por si e para si.",
    metaDescription:
      "A 100 Bytes é uma empresa de tecnologia fundada em 2020, focada em soluções modernas, fiáveis e acessíveis, com lojas físicas e assistência técnica especializada.",
    conteudo: `
      <p>A <strong>100 Bytes</strong> é uma empresa de tecnologia fundada em 2020, impulsionada pela inovação e pelo compromisso de oferecer soluções modernas, fiáveis e acessíveis. Desde então, tem crescido de forma consistente, acompanhando a evolução do setor e adaptando-se às necessidades dos clientes.</p>

      <p>Ao longo do percurso, expandiu a sua presença com a abertura de lojas físicas, reforçando a proximidade e proporcionando uma experiência completa, baseada no contacto direto, suporte técnico especializado e oferta diversificada de produtos e serviços.</p>

      <p>A empresa trabalha com foco na excelência, colocando a satisfação do cliente em primeiro lugar. Valoriza o atendimento personalizado, garantindo soluções ajustadas a cada necessidade, e aposta na transparência e credibilidade para construir relações de confiança.</p>

      <p>Conta com técnicos especializados, preparados para responder com eficiência aos desafios tecnológicos. Em constante evolução, acompanha tendências e inovações, posicionando-se como um parceiro tecnológico dedicado a simplificar e impulsionar o progresso dos seus clientes.</p>

      <h2>A nossa jornada</h2>
      <div class="info-steps">
        <div class="info-step">
          <div class="info-step__year">2020</div>
          <div class="info-step__t">Fundação</div>
          <p>Nasce a 100 Bytes com o propósito de transformar tecnologia em soluções para o futuro.</p>
        </div>
        <div class="info-step">
          <div class="info-step__year">Julho de 2025</div>
          <div class="info-step__t">Abertura da loja física</div>
          <p>Um novo capítulo começa com a abertura da nossa loja física na Liga Africana, mais perto de você.</p>
        </div>
      </div>
    `,
  },

  // ─────────────────────────────────────────── LOJAS ───────────────────
  lojas: {
    titulo: "Lojas",
    subtitulo: "Visite-nos. Atendimento personalizado e assistência técnica especializada.",
    metaDescription:
      "Loja física da 100 Bytes em Luanda: Liga Africana, com centro de assistência técnica especializada.",
    conteudo: `
      <div class="info-card">
        <h3>Loja 1 — Liga Africana</h3>
        <p>A 100 Bytes abriu a sua primeira loja física em julho de 2025, reforçando a proximidade com os seus clientes e a sua presença no mercado. Localizada na Rua da Liga Africana, n.º 81, em Luanda, disponibiliza soluções tecnológicas modernas e acessíveis para o dia a dia, tanto para clientes particulares como empresariais.</p>
        <p>Oferecemos uma ampla gama de produtos, incluindo equipamentos informáticos novos e seminovos, impressoras, periféricos, acessórios e consumíveis. Destacamo-nos ainda por uma forte oferta em equipamentos de rede (switches e routers) e servidores, sempre com foco na qualidade e em preços competitivos.</p>
        <p>A loja integra também um centro de assistência técnica, com uma equipa especializada na reparação e manutenção de diversos equipamentos eletrónicos.</p>
        <div class="info-meta">
          <div><i class="fas fa-map-marker-alt"></i><span>Rua da Liga Africana, n.º 81 — Luanda, Angola</span></div>
          <div><i class="fas fa-phone"></i><a href="tel:${tel(LOJA1_TEL)}">${LOJA1_TEL}</a></div>
          <div><i class="fab fa-whatsapp"></i><a href="https://wa.me/244928499325" target="_blank" rel="noopener">Falar por WhatsApp</a></div>
        </div>
      </div>

      <div class="info-note"><p><strong>Sede:</strong> Rua António Américo Lencastre, n.º 11 — Luanda &nbsp;·&nbsp; <a href="mailto:${EMAIL}">${EMAIL}</a> &nbsp;·&nbsp; <a href="tel:${tel(SEDE_TEL)}">${SEDE_TEL}</a></p></div>
    `,
  },

  // ─────────────────────────────────────── FORMAS DE PAGAMENTO ─────────
  "formas-de-pagamento": {
    titulo: "Formas de Pagamento",
    subtitulo: "Métodos de pagamento seguros, práticos e adaptados às suas necessidades.",
    metaDescription:
      "Métodos de pagamento da 100 Bytes: Entidade e Referência, Caixa Express e transferência bancária (IBAN).",
    conteudo: `
      <p>Na 100 Bytes, disponibilizamos métodos de pagamento seguros, práticos e adaptados às necessidades dos nossos clientes, garantindo uma experiência de compra simples e eficiente.</p>

      <h2>Entidade e Referência</h2>
      <p>O pagamento por Entidade e Referência permite efetuar o pagamento de forma cómoda através de Multicaixa, internet banking ou aplicações móveis. Após a finalização da sua encomenda, serão disponibilizados os dados necessários para pagamento, que deverá ser realizado dentro do prazo indicado.</p>

      <h2>Caixa Express</h2>
      <p>Através da aplicação Caixa Express, poderá efetuar o pagamento de forma rápida e segura diretamente a partir do seu dispositivo móvel. Este método oferece maior comodidade, permitindo concluir a sua compra sem necessidade de deslocação.</p>

      <h2>IBAN (Transferência Bancária)</h2>
      <p>O pagamento por transferência bancária (IBAN) permite ao cliente efetuar o pagamento diretamente a partir da sua conta bancária, através dos canais disponibilizados pela respetiva instituição financeira.</p>
      <p>Após a confirmação da encomenda, serão facultados ao cliente os dados bancários necessários para a realização da transferência. Para efeitos de correta identificação e validação do pagamento, o cliente deverá indicar, no campo descritivo da transferência, o <strong>número da encomenda</strong> associado.</p>
      <p>Adicionalmente, o cliente deverá remeter o respetivo comprovativo de pagamento para o endereço <a href="mailto:${EMAIL}">${EMAIL}</a>, de modo a agilizar o processo de validação.</p>

      <div class="info-note">
        <p>O processamento da encomenda ficará condicionado à confirmação do pagamento, não podendo a 100 Bytes ser responsabilizada por atrasos decorrentes de omissões, erros na identificação da transferência ou falta de envio do comprovativo por parte do cliente.</p>
        <p>Todos os pagamentos estão sujeitos a validação. A 100 Bytes reserva-se o direito de apenas processar e dar seguimento às encomendas após a confirmação do respetivo pagamento.</p>
      </div>

      <p>Para qualquer esclarecimento adicional, poderá contactar-nos através dos canais de suporte disponibilizados no website.</p>
    `,
  },

  // ─────────────────────────────────────── TROCAS E DEVOLUÇÕES ─────────
  "trocas-e-devolucoes": {
    titulo: "Trocas e Devoluções",
    subtitulo: "Política de Trocas, Devoluções e Garantias.",
    metaDescription:
      "Condições de trocas, devoluções, reembolsos e garantias da 100 Bytes: direito de devolução em 7 dias, condições de aceitação, custos e garantia dos produtos.",
    conteudo: `
      <p>Na 100 Bytes — Soluções Tecnológicas, Lda., trabalhamos para garantir total transparência e confiança em todas as suas compras. Nesta página encontra todas as condições relativas a devoluções, trocas, reembolsos e garantias.</p>

      <h2>Direito de Devolução (7 dias)</h2>
      <p>O Cliente pode devolver a sua encomenda no prazo de <strong>7 dias</strong>, sem necessidade de justificar o motivo.</p>
      <h3>Como solicitar</h3>
      <ul>
        <li>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></li>
        <li>Telefone: <a href="tel:${tel(SEDE_TEL)}">${SEDE_TEL}</a></li>
        <li>Ou através do suporte no website</li>
      </ul>
      <p>Deve indicar o <strong>número da encomenda ou fatura</strong>. Após o pedido, serão enviadas as instruções para devolução. O produto deve ser devolvido em condições adequadas, sem uso indevido.</p>

      <h2>Condições para aceitação da devolução</h2>
      <p>Para que a devolução seja aceite, o produto deve:</p>
      <ul>
        <li>Estar em perfeito estado;</li>
        <li>Incluir a embalagem original;</li>
        <li>Conter todos os acessórios e manuais;</li>
        <li>Não apresentar sinais de uso indevido.</li>
      </ul>
      <p>A 100 Bytes reserva-se o direito de verificar o estado do produto antes da aprovação.</p>

      <h2>Custos de devolução</h2>
      <ul>
        <li><strong>Por insatisfação:</strong> custos suportados pelo Cliente;</li>
        <li><strong>Por erro, defeito ou dano:</strong> custos suportados pela 100 Bytes.</li>
      </ul>
      <p>O reembolso está sujeito a verificação técnica.</p>

      <h2>Situações em que não é possível devolver</h2>
      <p>Não são aceites devoluções, por exemplo, de:</p>
      <ul>
        <li>Produtos usados ou danificados;</li>
        <li>Produtos sem embalagem original;</li>
        <li>Devoluções fora do prazo;</li>
        <li>Produtos personalizados;</li>
        <li>Produtos abertos que não permitem devolução.</li>
      </ul>

      <h2>Produtos não elegíveis para devolução</h2>
      <p>Por motivos de segurança e natureza do produto:</p>
      <ul>
        <li>Software e licenças digitais ativadas;</li>
        <li>Equipamentos instalados por terceiros não autorizados;</li>
        <li>Computadores alterados ou usados;</li>
        <li>Telemóveis e smartphones (exceto defeito comprovado).</li>
      </ul>

      <h2>Garantia dos produtos</h2>
      <p>Todos os produtos possuem garantia do fabricante.</p>
      <ul>
        <li>O prazo varia conforme o produto e o fabricante;</li>
        <li>A garantia cobre defeitos de fabrico;</li>
        <li>Não cobre mau uso ou danos físicos.</li>
      </ul>
      <p>A 100 Bytes presta todo o apoio necessário no processo de garantia, fazendo a intermediação com o fabricante.</p>

      <h2>Informações legais</h2>
      <ul>
        <li>Todos os produtos devolvidos serão analisados tecnicamente;</li>
        <li>A devolução pode ser recusada se não cumprir as condições;</li>
        <li>Esta política respeita a legislação em vigor na República de Angola.</li>
      </ul>

      <div class="info-note"><p><strong>Precisa de ajuda?</strong> A nossa equipa está disponível para apoiar em todo o processo: <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="tel:${tel(SEDE_TEL)}">${SEDE_TEL}</a></p></div>
    `,
  },

  // ─────────────────────────────────────── PERGUNTAS FREQUENTES (FAQ) ──
  faq: {
    titulo: "Perguntas Frequentes",
    subtitulo: "Reunimos as respostas às dúvidas mais comuns sobre compras, devoluções, garantias e assistência.",
    metaDescription:
      "Perguntas frequentes (FAQ) da 100 Bytes sobre devoluções, trocas, garantias, reparações, pagamentos e lojas.",
    conteudo: `
      ${faq([
        ["Posso devolver um produto?", "Sim. O Cliente dispõe do direito de livre resolução, podendo devolver o produto no prazo de <strong>7 (sete) dias</strong> a contar da sua receção, sem necessidade de indicação de motivo e sem encargos indemnizatórios. O exercício deste direito deve ser efetuado nos termos da legislação aplicável e das condições estabelecidas pela 100 Bytes."],
        ["Como faço um pedido de devolução?", "Para solicitar a devolução, o Cliente deverá contactar a 100 Bytes através dos canais disponíveis, indicando o número da encomenda ou da fatura. Após validação, serão fornecidas as instruções necessárias para a devolução do produto."],
        ["Em que condições posso devolver um produto?", "A devolução apenas será aceite caso o produto se encontre em perfeito estado de conservação, acompanhado da embalagem original, bem como de todos os acessórios, manuais e componentes incluídos. Não poderão existir sinais de uso indevido, danos ou qualquer alteração que comprometa a sua integridade."],
        ["Quem paga os custos de devolução?", "Os custos de devolução são suportados pelo Cliente nos casos de livre resolução por insatisfação. Contudo, em situações de defeito, erro de envio ou dano no transporte, os mesmos serão assumidos pela 100 Bytes, após validação da ocorrência."],
        ["Posso trocar um produto?", "Sim. A troca de produtos é possível, desde que sejam integralmente cumpridas as condições de devolução estabelecidas. O pedido encontra-se sujeito a verificação técnica prévia, com vista à confirmação do estado e conformidade do produto."],
        ["Existem produtos que não podem ser devolvidos?", "Sim. Determinados produtos não são elegíveis para devolução, designadamente: software ou licenças ativadas; produtos personalizados; equipamentos instalados por entidades não autorizadas; telemóveis ou dispositivos similares, salvo em caso de defeito comprovado."],
        ["O que acontece após a devolução ser aceite?", "Após a aceitação da devolução, a 100 Bytes poderá, conforme aplicável, proceder à substituição do produto, reparação, reembolso do valor pago ou emissão de crédito, de acordo com a situação verificada."],
        ["Os produtos têm garantia?", "Sim. Todos os produtos comercializados beneficiam de garantia, nos termos e condições definidos pelos respetivos fabricantes. A mesma aplica-se a eventuais defeitos de fabrico ou anomalias de funcionamento, em conformidade com a legislação aplicável."],
        ["Qual é o prazo de garantia?", "O prazo de garantia varia em função do fabricante, do tipo de produto e das condições específicas associadas a cada equipamento. Aplicam-se, para o efeito, os termos definidos pelo fabricante, em conformidade com a legislação em vigor."],
        ["O que não está coberto pela garantia?", "A garantia não abrange situações resultantes de utilização indevida, negligente ou em desconformidade com as instruções do fabricante. Estão igualmente excluídos danos físicos, intervenções técnicas não autorizadas e prejuízos decorrentes de fatores externos, como falhas de energia, líquidos, humidade ou condições ambientais inadequadas."],
        ["A 100 Bytes faz reparações?", "Sim. A 100 Bytes disponibiliza serviços técnicos especializados, assegurados por uma equipa qualificada para diagnóstico, manutenção e reparação de diversos equipamentos eletrónicos."],
        ["O que devo fazer antes de enviar um equipamento para reparação?", "Antes de entregar o equipamento para reparação, o Cliente deverá assegurar a realização de cópias de segurança (backup) de todos os dados. A 100 Bytes não se responsabiliza por qualquer perda de informação durante o processo técnico."],
        ["O que fazer se a embalagem chegar danificada?", "Caso a embalagem apresente danos ou sinais de violação, o Cliente deverá abster-se de a abrir, registar evidência fotográfica do estado no momento da receção e contactar de imediato a 100 Bytes para as devidas diligências."],
        ["Quais são os métodos de pagamento disponíveis?", "A 100 Bytes disponibiliza os seguintes métodos de pagamento: Entidade e Referência, Caixa Express e transferência bancária (IBAN), assegurando soluções seguras e eficientes."],
        ["Como posso contactar o suporte?", "Através de email (<a href='mailto:" + EMAIL + "'>" + EMAIL + "</a>), telefone (<a href='tel:" + tel(LOJA1_TEL) + "'>" + LOJA1_TEL + "</a>) ou pelo formulário na página de <a href='/apoio-ao-cliente'>Apoio ao Cliente</a>."],
        ["Onde está localizada a loja?", "Rua da Liga Africana, n.º 81, Luanda."],
        ["Onde está localizado o Centro de Assistência Técnica?", "Na nossa loja — Rua da Liga Africana, n.º 81, Luanda."],
      ])}

      <div class="info-note"><p>Não encontrou a resposta que procurava? Fale connosco através da página de <a href="/apoio-ao-cliente">Apoio ao Cliente</a>.</p></div>
    `,
  },

  // ─────────────────────────────────────── APOIO AO CLIENTE ───────────
  "apoio-ao-cliente": {
    titulo: "Apoio ao Cliente",
    subtitulo: "Estamos comprometidos em prestar um apoio rápido, eficiente e personalizado.",
    metaDescription:
      "Apoio ao Cliente da 100 Bytes: contactos, formulário de suporte e assistência técnica especializada.",
    conteudo: `
      <p>Na 100 Bytes, estamos comprometidos em prestar um apoio rápido, eficiente e personalizado. A nossa equipa encontra-se disponível para esclarecer dúvidas, prestar assistência técnica e acompanhar qualquer questão relacionada com os nossos produtos e serviços.</p>

      <div class="info-card">
        <div class="info-meta" style="margin-top:0;">
          <div><i class="fas fa-envelope"></i><a href="mailto:${EMAIL}">${EMAIL}</a></div>
          <div><i class="fas fa-phone"></i><a href="tel:${tel(LOJA1_TEL)}">${LOJA1_TEL}</a></div>
          <div><i class="fas fa-map-marker-alt"></i><span>Rua da Liga Africana, n.º 81, Luanda</span></div>
        </div>
      </div>

      <div class="info-note"><p>Antes de nos contactar, veja se a sua dúvida já tem resposta nas <a href="/faq">Perguntas Frequentes</a>.</p></div>

      <h2>Formulário de contacto</h2>
      <p>Submeta o seu pedido de forma simples e direta. A nossa equipa analisará a sua solicitação e responderá com a maior brevidade possível.</p>
      <form id="supportForm" class="contact-form">
        <div class="form-row">
          <div class="col-md-6 form-group mb-3">
            <label for="sfNome">Nome</label>
            <input type="text" class="form-control" id="sfNome" placeholder="O seu nome" required>
          </div>
          <div class="col-md-6 form-group mb-3">
            <label for="sfEmail">Email</label>
            <input type="email" class="form-control" id="sfEmail" placeholder="O seu email" required>
          </div>
        </div>
        <div class="form-group mb-3">
          <label for="sfAssunto">Assunto</label>
          <input type="text" class="form-control" id="sfAssunto" placeholder="Assunto do pedido">
        </div>
        <div class="form-group mb-3">
          <label for="sfMensagem">Mensagem</label>
          <textarea class="form-control" id="sfMensagem" placeholder="Como podemos ajudar?" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary px-4">Enviar pedido</button>
      </form>
    `,
  },

  // ─────────────────────────────────────── TERMOS E CONDIÇÕES ─────────
  "termos-e-condicoes": {
    titulo: "Termos e Condições",
    subtitulo: "Termos e Condições de Prestação de Serviços e Venda de Produtos Informáticos.",
    metaDescription:
      "Termos e Condições da 100 Bytes — Soluções Tecnológicas, Lda.: objeto, aceitação, preços, entrega, garantias, trocas, responsabilidade e foro.",
    conteudo: `
      <h2>1. Identificação da Empresa</h2>
      <p><strong>1.1.</strong> A presente entidade, 100 BYTES – SOLUÇÕES TECNOLÓGICAS, LDA., sociedade comercial constituída ao abrigo da legislação angolana, com o número de matrícula 707-20/200817, com sede na Rua António Américo Lencastre, n.º 11, Luanda e com o número de identificação fiscal 5000568651, doravante designada por "Empresa", estabelece os presentes Termos e Condições.</p>
      <p><strong>1.2.</strong> A Empresa dispõe ainda de estabelecimentos comerciais localizados:</p>
      <ul class="info-alineas">
        <li>a) Rua da Liga Africana, n.º 81 – Luanda;</li>
        <li>b) Rua da Samba, n.º 153 – Samba.</li>
      </ul>
      <h2>2. Objeto</h2>
      <p><strong>2.1.</strong> Os presentes Termos e Condições têm por objeto a definição e regulação das relações jurídicas estabelecidas entre a Empresa e os seus Clientes, no âmbito da disponibilização, comercialização e prestação de bens e serviços na área das tecnologias de informação.</p>
      <p><strong>2.2.</strong> Para efeitos do disposto no número anterior, incluem-se, nomeadamente, as seguintes atividades:</p>
      <ul class="info-alineas">
        <li>a) Comercialização de equipamentos informáticos, componentes, periféricos e demais dispositivos tecnológicos (hardware);</li>
        <li>b) Licenciamento, fornecimento e comercialização de programas informáticos (software), próprios ou de terceiros;</li>
        <li>c) Prestação de serviços especializados em tecnologias de informação, incluindo consultoria técnica e tecnológica;</li>
        <li>d) Serviços de assistência técnica, suporte técnico e manutenção, de carácter preventivo e corretivo;</li>
        <li>e) Instalação, configuração, implementação e otimização de sistemas informáticos, redes e infraestruturas tecnológicas.</li>
      </ul>
      <p><strong>2.3.</strong> A Empresa reserva-se o direito de ampliar, restringir ou modificar o âmbito das atividades acima descritas, em função da evolução tecnológica, das necessidades do mercado ou de decisões estratégicas internas, sem prejuízo das obrigações previamente assumidas.</p>
      <h2>3. Âmbito de Aplicação</h2>
      <p><strong>3.1.</strong> Os presentes Termos e Condições aplicam-se a todas as relações comerciais, contratuais e pré-contratuais estabelecidas entre a Empresa e os seus Clientes, independentemente do meio ou canal utilizado para a sua formalização.</p>
      <p><strong>3.2.</strong> Para efeitos do disposto no número anterior, os presentes Termos abrangem, designadamente:</p>
      <ul class="info-alineas">
        <li>a) Todas as transações realizadas nos estabelecimentos comerciais físicos da Empresa;</li>
        <li>b) As operações, encomendas e demais interações efetuadas através do website oficial ou quaisquer plataformas digitais sob gestão da Empresa;</li>
        <li>c) A prestação de quaisquer serviços informáticos solicitados pelo Cliente, independentemente da sua natureza, complexidade ou forma de execução.</li>
      </ul>
      <p><strong>3.3.</strong> Os presentes Termos são aplicáveis a todos os Clientes, sejam pessoas singulares ou coletivas, presumindo-se o seu conhecimento e aceitação no momento da aquisição de produtos, contratação de serviços ou utilização de qualquer canal disponibilizado pela Empresa.</p>
      <h2>4. Aceitação</h2>
      <p><strong>4.1.</strong> A aquisição de quaisquer produtos, bem como a contratação de serviços disponibilizados pela Empresa, por qualquer meio ou canal, implica a aceitação plena, expressa e sem reservas dos presentes Termos e Condições, os quais se consideram integralmente conhecidos pelo Cliente.</p>
      <p><strong>4.2.</strong> A aceitação referida no número anterior produz todos os efeitos legais, sendo equiparada, para todos os efeitos, à celebração de um acordo escrito, não sendo necessária qualquer assinatura adicional.</p>
      <p><strong>4.3.</strong> Presume-se que o Cliente leu, compreendeu e concordou com o conteúdo dos presentes Termos previamente à realização de qualquer transação, não podendo invocar o seu desconhecimento para efeitos de exclusão ou limitação de responsabilidade.</p>
      <p><strong>4.4.</strong> Sem prejuízo do disposto acima, a Empresa reserva-se o direito de, sempre que considere necessário, exigir a aceitação expressa e formal dos presentes Termos, nomeadamente através de meios eletrónicos ou assinatura física.</p>
      <h2>5. Disponibilidade de Produtos e Serviços</h2>
      <p><strong>5.1.</strong> Todos os produtos e serviços disponibilizados pela Empresa encontram-se sujeitos à respetiva disponibilidade em stock ou capacidade operacional, no momento da encomenda ou contratação.</p>
      <p><strong>5.2.</strong> A Empresa reserva-se o direito de, a todo o tempo e sem necessidade de aviso prévio, alterar, suspender, limitar ou descontinuar, total ou parcialmente, a disponibilização de quaisquer produtos ou serviços, por razões comerciais, técnicas, logísticas ou estratégicas.</p>
      <p><strong>5.3.</strong> As características técnicas, especificações, funcionalidades, configurações e demais elementos descritivos dos produtos e serviços podem ser alterados pelos respetivos fabricantes, fornecedores ou pela própria Empresa, sem aviso prévio, não podendo tais alterações ser imputadas à Empresa, desde que não comprometam a funcionalidade essencial do produto ou serviço contratado.</p>
      <p><strong>5.4.</strong> As imagens, descrições e demais informações constantes no website, materiais promocionais ou quaisquer outros suportes têm carácter meramente indicativo e informativo, podendo não corresponder integralmente ao produto final disponibilizado.</p>
      <p><strong>5.5.</strong> Em caso de indisponibilidade de produto após a realização de encomenda, a Empresa compromete-se a informar o Cliente com a maior brevidade possível, podendo propor solução alternativa, reembolso ou substituição equivalente, sem que daí resulte qualquer obrigação indemnizatória adicional.</p>
      <h2>6. Preços e Pagamentos</h2>
      <p><strong>6.1.</strong> Todos os preços apresentados pela Empresa encontram-se expressos em Kwanzas (AOA), podendo ou não incluir impostos, taxas ou encargos adicionais legalmente aplicáveis, os quais serão devidamente indicados quando aplicáveis.</p>
      <p><strong>6.2.</strong> A Empresa reserva-se o direito de, a qualquer momento e sem aviso prévio, proceder à atualização, revisão ou alteração dos preços dos produtos e serviços, não afetando, contudo, as transações já concluídas ou devidamente formalizadas.</p>
      <p><strong>6.3.</strong> Salvo estipulação expressa em contrário, o pagamento deverá ser efetuado no momento da aquisição do produto ou da contratação do serviço, através dos meios de pagamento disponibilizados pela Empresa.</p>
      <p><strong>6.4.</strong> Nos casos em que sejam acordadas condições de pagamento diferido, o Cliente obriga-se a cumprir integralmente os prazos estabelecidos, sob pena de aplicação de medidas previstas nos presentes Termos e na legislação aplicável.</p>
      <p><strong>6.5.</strong> O incumprimento das obrigações de pagamento confere à Empresa o direito de suspender, limitar ou cessar, de forma imediata e sem aviso prévio, o fornecimento de quaisquer produtos ou serviços, sem prejuízo do direito à cobrança dos valores em dívida.</p>
      <p><strong>6.6.</strong> A Empresa reserva-se ainda o direito de aplicar juros de mora, encargos administrativos ou outras penalizações legalmente admissíveis, em caso de atraso no pagamento.</p>
      <p><strong>6.7.</strong> Quaisquer custos adicionais decorrentes de métodos de pagamento específicos, comissões bancárias ou encargos de terceiros serão da exclusiva responsabilidade do Cliente, quando aplicável.</p>
      <h2>7. Entrega e Levantamento</h2>
      <p><strong>7.1.</strong> Os produtos adquiridos pelo Cliente poderão ser levantados nos estabelecimentos comerciais da Empresa ou entregues em local a indicar pelo Cliente, mediante acordo prévio quanto às condições de entrega, custos associados e prazos estimados.</p>
      <p><strong>7.2.</strong> Os prazos de entrega indicados pela Empresa têm carácter meramente estimativo e indicativo, não constituindo, em caso algum, obrigação de cumprimento pontual, salvo estipulação expressa em contrário por escrito.</p>
      <p><strong>7.3.</strong> A Empresa não poderá ser responsabilizada por atrasos na entrega resultantes de factos que não lhe sejam diretamente imputáveis, nomeadamente aqueles decorrentes de atuação de terceiros, operadores logísticos, fornecedores, constrangimentos operacionais, falhas de transporte, limitações geográficas ou quaisquer circunstâncias de força maior.</p>
      <p><strong>7.4.</strong> Considera-se que a entrega foi efetuada no momento em que o produto é disponibilizado ao Cliente, ou à pessoa por este indicada, no local acordado, transferindo-se, a partir desse momento, todos os riscos associados ao produto para o Cliente.</p>
      <p><strong>7.5.</strong> Compete ao Cliente verificar, no ato de receção, o estado da embalagem e dos produtos entregues, devendo comunicar de imediato à Empresa qualquer anomalia visível, dano ou desconformidade, sob pena de se considerar a entrega aceite em conformidade.</p>
      <p><strong>7.6.</strong> Caso a embalagem apresente sinais de violação, dano, abertura indevida ou qualquer indício de comprometimento da integridade da encomenda, o Cliente deverá:</p>
      <ul class="info-alineas">
        <li>a) Abster-se de abrir a encomenda;</li>
        <li>b) Registar evidência fotográfica clara do estado da embalagem no momento da receção;</li>
        <li>c) Comunicar imediatamente a ocorrência à Empresa.</li>
      </ul>
      <p><strong>7.7.</strong> O incumprimento do disposto no número anterior poderá comprometer a aceitação de eventuais reclamações relacionadas com danos ou extravio de produtos.</p>
      <p><strong>7.8.</strong> Em caso de impossibilidade de entrega por facto imputável ao Cliente, incluindo ausência no local acordado ou fornecimento de informações incorretas, a Empresa reserva-se o direito de cobrar custos adicionais de nova tentativa de entrega ou armazenagem, quando aplicável.</p>
      <h2>8. Garantias</h2>
      <p><strong>8.1.</strong> Os produtos comercializados pela Empresa beneficiam de garantia nos termos e condições definidos pelos respetivos fabricantes, podendo tais condições constar de certificados de garantia, documentação do produto ou outros meios disponibilizados pelo fabricante.</p>
      <p><strong>8.2.</strong> O prazo de garantia aplicável varia em função do fabricante, do tipo de produto e das condições específicas associadas a cada bem, sendo aplicável o regime definido pelo respetivo fabricante e pela legislação em vigor na República de Angola.</p>
      <p><strong>8.3.</strong> A garantia é válida exclusivamente quando se verifique o correto manuseamento, utilização e conservação dos produtos, nos termos das instruções do fabricante, ficando excluídas situações de uso indevido, negligência, intervenção não autorizada ou danos causados por fatores externos.</p>
      <p><strong>8.4.</strong> Em caso de defeito de fabrico ou anomalia de funcionamento, o fabricante será considerado o responsável direto pela garantia, sem prejuízo dos direitos legalmente conferidos ao consumidor ao abrigo da legislação aplicável.</p>
      <p><strong>8.5.</strong> A Empresa atuará como intermediária no processo de garantia, assegurando o encaminhamento e acompanhamento do respetivo processo junto do fabricante ou distribuidor.</p>
      <p><strong>8.6.</strong> Sempre que, após análise técnica, se verifique que o produto não apresenta defeito coberto pela garantia, a Empresa reserva-se o direito de cobrar custos de diagnóstico, transporte ou intervenção técnica, quando aplicável.</p>
      <h2>9. Trocas e Devoluções</h2>
      <p><strong>9.1.</strong> O Cliente dispõe do direito de resolver o contrato, sem necessidade de indicação de motivo e sem qualquer encargo indemnizatório, no prazo de 7 (sete) dias, contado a partir da data de receção da encomenda, nos termos da legislação aplicável na República de Angola.</p>
      <p><strong>9.2.</strong> Para efeitos do exercício do direito de livre resolução, o Cliente deverá comunicar expressamente a sua intenção à Empresa, através dos canais de contacto disponibilizados, designadamente:</p>
      <ul class="info-alineas">
        <li>a) Endereço de correio eletrónico: <a href="mailto:geral@100bytes.co.ao">geral@100bytes.co.ao</a></li>
        <li>b) Contacto telefónico: <a href="tel:+244946920882">+244 946 920 882</a></li>
        <li>c) Outros meios disponibilizados no website</li>
      </ul>
      <p><strong>9.3.</strong> A comunicação deverá conter, obrigatoriamente, a identificação da operação, mediante indicação do número da encomenda ou da fatura.</p>
      <p><strong>9.4.</strong> Após receção do pedido, a Empresa fornecerá as instruções necessárias para a devolução do(s) produto(s), devendo o Cliente proceder ao envio no prazo indicado.</p>
      <p><strong>9.5.</strong> A aceitação de devoluções encontra-se condicionada à restituição dos produtos em perfeito estado de conservação, com a respetiva embalagem original, bem como todos os acessórios, componentes e manuais incluídos no momento da entrega, não podendo apresentar sinais de utilização indevida, alteração ou dano.</p>
      <p><strong>9.6.</strong> A Empresa reserva-se o direito de proceder à verificação técnica dos produtos devolvidos, podendo recusar a devolução, troca ou reembolso, ou proceder à redução proporcional do valor a restituir, caso se verifique incumprimento das condições aplicáveis ou depreciação do bem.</p>
      <p><strong>9.7.</strong> Nos casos de exercício do direito de livre resolução por iniciativa do Cliente, os custos de transporte associados à devolução serão suportados pelo Cliente.</p>
      <p><strong>9.8.</strong> Sem prejuízo do disposto no número anterior, nos casos de produto com defeito, envio incorreto ou dano ocorrido durante o transporte, os custos de devolução serão suportados pela Empresa, após validação da ocorrência.</p>
      <p><strong>9.9.</strong> O direito de devolução poderá não ser aplicável nos casos legalmente admissíveis, designadamente quando:</p>
      <ul class="info-alineas">
        <li>a) Os produtos apresentem sinais de utilização indevida ou dano imputável ao Cliente;</li>
        <li>b) Se encontrem incompletos ou sem embalagem original;</li>
        <li>c) A devolução seja efetuada fora do prazo legalmente estabelecido;</li>
        <li>d) Se trate de produtos personalizados ou configurados de acordo com especificações do Cliente;</li>
        <li>e) Pela sua natureza, não possam ser devolvidos após abertura ou utilização;</li>
        <li>f) Se trate de software, licenças digitais ou conteúdos ativados;</li>
        <li>g) Equipamentos instalados por entidades não autorizadas;</li>
        <li>h) Telemóveis, smartphones ou dispositivos similares, salvo defeito comprovado.</li>
      </ul>
      <p><strong>9.10.</strong> Em caso de aceitação da devolução, a Empresa poderá optar, conforme aplicável, pela substituição do produto, reparação, emissão de crédito ou reembolso, não sendo devida qualquer indemnização adicional.</p>
      <p><strong>9.11.</strong> O disposto na presente cláusula não prejudica os direitos legalmente conferidos ao consumidor ao abrigo da legislação em vigor na República de Angola.</p>
      <h2>10. Responsabilidade</h2>
      <p><strong>10.1.</strong> A Empresa compromete-se a atuar com diligência e de acordo com as melhores práticas técnicas, não podendo, contudo, garantir a ausência de erros, falhas técnicas, interrupções ou resultados específicos decorrentes da utilização dos produtos ou serviços.</p>
      <p><strong>10.2.</strong> Sem prejuízo do disposto na legislação aplicável, a responsabilidade da Empresa limita-se aos danos diretos comprovadamente resultantes de dolo ou negligência grave, ficando expressamente excluída qualquer responsabilidade por danos indiretos, lucros cessantes, perda de oportunidades de negócio, perda de receitas ou quaisquer prejuízos consequenciais.</p>
      <p><strong>10.3.</strong> A Empresa não será, em caso algum, responsável por:</p>
      <ul class="info-alineas">
        <li>a) Perda, destruição, corrupção ou inacessibilidade de dados armazenados em equipamentos objeto de intervenção técnica;</li>
        <li>b) Danos resultantes de incompatibilidades entre hardware e software, ou de inadequação dos produtos às necessidades específicas do Cliente;</li>
        <li>c) Utilização indevida, negligente ou em desconformidade com as instruções técnicas dos produtos ou serviços;</li>
        <li>d) Falhas de energia, redes de telecomunicações, vírus informáticos, ataques cibernéticos ou quaisquer fatores externos alheios ao controlo da Empresa;</li>
        <li>e) Intervenções realizadas por terceiros não autorizados;</li>
        <li>f) Prejuízos comerciais, interrupções de atividade ou perdas financeiras de qualquer natureza.</li>
      </ul>
      <p><strong>10.4.</strong> Compete exclusivamente ao Cliente assegurar a realização de cópias de segurança (backups) de todos os dados existentes nos seus equipamentos antes da sua entrega à Empresa ou da intervenção técnica, renunciando expressamente a qualquer reclamação por perda de informação.</p>
      <p><strong>10.5.</strong> Em qualquer circunstância, a responsabilidade total da Empresa, independentemente da sua natureza, não poderá exceder o valor efetivamente pago pelo Cliente pelo produto ou serviço que originou o facto gerador da responsabilidade.</p>
      <p><strong>10.6.</strong> O Cliente reconhece e aceita que os serviços informáticos, pela sua natureza técnica e complexa, estão sujeitos a limitações inerentes, não podendo a Empresa garantir resultados específicos, salvo quando expressamente acordado por escrito.</p>
      <h2>11. Serviços Técnicos</h2>
      <p><strong>11.1.</strong> A Empresa compromete-se a executar os serviços técnicos com diligência, competência e de acordo com as melhores práticas do sector das tecnologias de informação, não podendo, contudo, garantir a resolução integral de todas as avarias ou a obtenção de resultados específicos, atendendo à natureza técnica e complexa dos sistemas informáticos.</p>
      <p><strong>11.2.</strong> Salvo acordo expresso em contrário, não é garantida a recuperação de dados, informações ou conteúdos existentes nos equipamentos objeto de intervenção técnica, sendo tais operações dependentes de múltiplos fatores técnicos alheios ao controlo da Empresa.</p>
      <p><strong>11.3.</strong> Compete exclusivamente ao Cliente assegurar a realização prévia de cópias de segurança (backups) de todos os dados existentes nos equipamentos, antes da sua entrega para diagnóstico, reparação ou qualquer outro tipo de intervenção, renunciando expressamente a qualquer responsabilidade da Empresa por perda de informação.</p>
      <p><strong>11.4.</strong> A Empresa reserva-se o direito de efetuar diagnósticos técnicos prévios e de apresentar orçamento ao Cliente, podendo a execução dos serviços ficar condicionada à aceitação expressa do referido orçamento.</p>
      <p><strong>11.5.</strong> Sempre que, após análise técnica, se verifique a inexistência de avaria, impossibilidade de reparação ou não aceitação do orçamento pelo Cliente, a Empresa poderá cobrar custos de diagnóstico, verificação ou manuseamento, quando aplicável.</p>
      <p><strong>11.6.</strong> Os equipamentos entregues à Empresa deverão ser levantados pelo Cliente no prazo máximo de 60 (sessenta) dias após notificação de conclusão do serviço ou disponibilização para levantamento.</p>
      <p><strong>11.7.</strong> Findo o prazo referido no número anterior, e na ausência de levantamento ou contacto por parte do Cliente, a Empresa poderá considerar o equipamento como abandonado, reservandose o direito de lhe dar o destino que entender adequado, incluindo eliminação, reutilização ou alienação, sem direito a qualquer indemnização.</p>
      <p><strong>11.8.</strong> A Empresa não se responsabiliza por acessórios, consumíveis ou componentes não identificados no momento da receção do equipamento, sendo recomendada a sua remoção prévia pelo Cliente.</p>
      <h2>12. Propriedade Intelectual</h2>
      <p><strong>12.1.</strong> Todos os direitos de propriedade intelectual relativos a software, aplicações, sistemas, plataformas, códigos-fonte, algoritmos, bases de dados, documentação técnica, interfaces, designs, bem como quaisquer outras soluções tecnológicas desenvolvidas, fornecidas ou disponibilizadas pela Empresa, permanecem, em exclusivo, propriedade da Empresa ou dos respetivos licenciantes, salvo estipulação expressa em contrário por escrito.</p>
      <p><strong>12.2.</strong> Salvo acordo escrito que disponha de forma diversa, a prestação de serviços ou fornecimento de soluções pela Empresa não implica a cessão, transmissão ou atribuição de quaisquer direitos de propriedade intelectual ao Cliente, sendo apenas concedido um direito de utilização limitado, não exclusivo, intransmissível e condicionado aos termos acordados.</p>
      <p><strong>12.3.</strong> O Cliente obriga-se a não copiar, reproduzir, modificar, adaptar, distribuir, descompilar, efetuar engenharia inversa ou utilizar, por qualquer forma, os elementos protegidos por direitos de propriedade intelectual da Empresa, fora dos limites expressamente autorizados.</p>
      <p><strong>12.4.</strong> Todos os conteúdos disponibilizados pela Empresa, incluindo textos, imagens, logótipos, marcas, layouts e demais elementos presentes em suportes físicos ou digitais, encontram-se protegidos por direitos de propriedade intelectual, sendo proibida a sua utilização sem autorização prévia e por escrito.</p>
      <p><strong>12.5.</strong> Qualquer utilização indevida dos elementos referidos nos números anteriores confere à Empresa o direito de recorrer aos meios legais disponíveis, incluindo a exigência de indemnização pelos danos sofridos.</p>
      <h2>13. Confidencialidade</h2>
      <p><strong>13.1.</strong> A Empresa compromete-se a tratar como confidenciais todas as informações, dados, documentos, especificações técnicas, credenciais de acesso e demais elementos a que tenha acesso no âmbito da relação com o Cliente, independentemente do seu suporte ou forma de comunicação.</p>
      <p><strong>13.2.</strong> Para efeitos do disposto no número anterior, consideram-se confidenciais todas as informações que, pela sua natureza, conteúdo ou circunstâncias de divulgação, não sejam de domínio público e cuja divulgação possa causar prejuízo ao Cliente.</p>
      <p><strong>13.3.</strong> A Empresa obriga-se a utilizar as informações confidenciais exclusivamente para fins relacionados com a execução dos serviços ou cumprimento das suas obrigações contratuais, abstendo-se de as divulgar, reproduzir ou transmitir a terceiros sem autorização prévia e por escrito do Cliente.</p>
      <p><strong>13.4.</strong> Excetuam-se do dever de confidencialidade:</p>
      <ul class="info-alineas">
        <li>a) As informações que sejam ou se tornem públicas sem violação dos presentes Termos;</li>
        <li>b) As informações cuja divulgação seja exigida por lei, decisão judicial ou ordem de autoridade competente;</li>
        <li>c) As informações cuja divulgação seja necessária para a execução dos serviços, desde que partilhadas com colaboradores ou parceiros sujeitos a deveres de confidencialidade equivalentes.</li>
      </ul>
      <p><strong>13.5.</strong> O dever de confidencialidade manter-se-á em vigor durante toda a relação contratual e após a sua cessação, por período indefinido ou enquanto as informações não se tornarem públicas por meios legítimos.</p>
      <p><strong>13.6.</strong> A violação do disposto na presente cláusula confere à parte lesada o direito de recorrer aos meios legais aplicáveis, incluindo a exigência de indemnização pelos danos causados.</p>
      <h2>14. Proteção de Dados</h2>
      <p><strong>14.1.</strong> A Empresa compromete-se a tratar os dados pessoais dos Clientes em conformidade com a legislação aplicável na República de Angola, bem como com as melhores práticas internacionais em matéria de proteção de dados e segurança da informação.</p>
      <p><strong>14.2.</strong> Os dados pessoais recolhidos serão utilizados exclusivamente para fins legítimos, determinados e explícitos, nomeadamente para:</p>
      <ul class="info-alineas">
        <li>a) Processamento de encomendas e prestação de serviços;</li>
        <li>b) Gestão da relação comercial com o Cliente;</li>
        <li>c) Cumprimento de obrigações legais e fiscais;</li>
        <li>d) Comunicação com o Cliente, incluindo notificações operacionais e, quando aplicável, comunicações comerciais.</li>
      </ul>
      <p><strong>14.3.</strong> A Empresa adota medidas técnicas e organizativas adequadas para garantir a segurança, integridade e confidencialidade dos dados pessoais, prevenindo o acesso não autorizado, a divulgação, alteração ou destruição indevida dos mesmos.</p>
      <p><strong>14.4.</strong> Os dados pessoais poderão ser partilhados com terceiros apenas quando tal seja necessário para a execução dos serviços, cumprimento de obrigações legais ou funcionamento operacional da atividade, nomeadamente com parceiros, fornecedores ou entidades públicas, ficando estes igualmente sujeitos a deveres de confidencialidade.</p>
      <p><strong>14.5.</strong> O Cliente tem o direito de solicitar o acesso, retificação, atualização ou eliminação dos seus dados pessoais, nos termos da legislação aplicável, mediante pedido dirigido à Empresa através dos canais de contacto disponibilizados.</p>
      <p><strong>14.6.</strong> A Empresa compromete-se a conservar os dados pessoais apenas pelo período necessário à prossecução das finalidades para as quais foram recolhidos ou conforme exigido por lei.</p>
      <p><strong>14.7.</strong> Sempre que aplicável, e no contexto da utilização do website, poderão ser utilizados cookies ou tecnologias similares, com o objetivo de melhorar a experiência de navegação, sendo o Cliente devidamente informado nos termos legais.</p>
      <p><strong>14.8.</strong> O Cliente declara ter tomado conhecimento da presente cláusula e autoriza o tratamento dos seus dados pessoais nos termos aqui previstos, no momento da utilização dos serviços ou aquisição de produtos.</p>
      <h2>15. Força Maior</h2>
      <p><strong>15.1.</strong> A Empresa não será responsável pelo incumprimento, total ou parcial, das suas obrigações, quando tal resulte de eventos de força maior, entendendo-se como tais quaisquer factos imprevisíveis, inevitáveis e alheios à sua vontade, que impeçam ou dificultem o cumprimento das obrigações assumidas.</p>
      <p><strong>15.2.</strong> Para efeitos do disposto no número anterior, consideram-se situações de força maior aquelas que incluem, nomeadamente, mas não se limitam a:</p>
      <ul class="info-alineas">
        <li>a) Falhas de fornecimento de energia elétrica, redes de telecomunicações ou serviços essenciais;</li>
        <li>b) Catástrofes naturais, incluindo inundações, tempestades, sismos ou outros fenómenos naturais;</li>
        <li>c) Incêndios, explosões ou acidentes de grande dimensão;</li>
        <li>d) Conflitos sociais, greves, motins, atos de vandalismo ou perturbações da ordem pública;</li>
        <li>e) Atos governamentais, decisões administrativas ou restrições legais imprevistas;</li>
        <li>f) Falhas ou interrupções de serviços prestados por terceiros indispensáveis à atividade da Empresa.</li>
      </ul>
      <p><strong>15.3.</strong> A verificação de uma situação de força maior suspende, durante o período da sua ocorrência, o cumprimento das obrigações afetadas, não conferindo ao Cliente o direito a qualquer indemnização.</p>
      <p><strong>15.4.</strong> A Empresa envidará esforços razoáveis para minimizar os efeitos das situações de força maior e retomar o normal funcionamento dos seus serviços com a maior brevidade possível.</p>
      <p><strong>15.5.</strong> Caso a situação de força maior se prolongue por período superior a 30 (trinta) dias, qualquer das partes poderá resolver a relação contratual, sem direito a indemnização, mediante comunicação prévia.</p>
      <h2>16. Rescisão</h2>
      <p><strong>16.1.</strong> A Empresa reserva-se o direito de recusar, suspender ou cessar, total ou parcialmente, a prestação de serviços ou fornecimento de produtos, a qualquer momento, sempre que se verifique justa causa, nos termos dos presentes Termos e da legislação aplicável.</p>
      <p><strong>16.2.</strong> Para efeitos do disposto no número anterior, constituem, nomeadamente, fundamentos de rescisão ou suspensão:</p>
      <ul class="info-alineas">
        <li>a) Utilização indevida, abusiva ou em desconformidade com os serviços ou produtos disponibilizados;</li>
        <li>b) Tentativa de fraude, burla ou prática de atos ilícitos;</li>
        <li>c) Comportamento abusivo, ofensivo ou inadequado para com colaboradores da Empresa;</li>
        <li>d) Incumprimento das obrigações de pagamento, nos prazos acordados;</li>
        <li>e) Violação de quaisquer disposições dos presentes Termos e Condições.</li>
      </ul>
      <p><strong>16.3.</strong> A rescisão ou suspensão poderá produzir efeitos imediatos, sem necessidade de aviso prévio, sempre que a gravidade da situação o justifique, não conferindo ao Cliente o direito a qualquer indemnização ou compensação.</p>
      <p><strong>16.4.</strong> A cessação da relação contratual não prejudica o direito da Empresa a exigir o pagamento de quaisquer valores em dívida, nem afasta a responsabilidade do Cliente por obrigações anteriormente constituídas.</p>
      <p><strong>16.5.</strong> A Empresa reserva-se ainda o direito de recusar futuras transações ou prestações de serviços ao Cliente que tenha incorrido em situações de incumprimento ou comportamento inadequado.</p>
      <h2>17. Legislação e Foro</h2>
      <p><strong>17.1.</strong> Os presentes Termos e Condições regem-se e são interpretados de acordo com a legislação em vigor na República de Angola.</p>
      <p><strong>17.2.</strong> Para a resolução de quaisquer litígios emergentes da interpretação, execução ou validade dos presentes Termos e Condições, as partes acordam em submeter-se à jurisdição exclusiva dos tribunais da comarca de Luanda, com expressa renúncia a qualquer outro foro que, por lei, lhes possa corresponder.</p>
      <p><strong>17.3.</strong> Sem prejuízo do disposto no número anterior, as partes comprometem-se a envidar esforços no sentido de resolver, de forma amigável e extrajudicial, quaisquer divergências ou conflitos que possam surgir no âmbito da relação estabelecida.</p>
      <h2>18. Disposições Finais</h2>
      <p><strong>18.1.</strong> A Empresa reserva-se o direito de, a qualquer momento e sem necessidade de aviso prévio, alterar, atualizar ou modificar os presentes Termos e Condições, em função de alterações legais, regulamentares, tecnológicas ou estratégicas.</p>
      <p><strong>18.2.</strong> As alterações referidas no número anterior entram em vigor a partir da sua publicação nos canais oficiais da Empresa, nomeadamente no seu website ou outros meios de comunicação utilizados, considerando-se automaticamente aceites pelo Cliente aquando da continuidade da utilização dos serviços ou aquisição de produtos.</p>
      <p><strong>18.3.</strong> Caso qualquer disposição dos presentes Termos e Condições venha a ser considerada inválida, ilegal ou inexequível por autoridade competente, tal não afetará a validade, legalidade ou exequibilidade das restantes disposições, as quais permanecerão plenamente em vigor.</p>
      <p><strong>18.4.</strong> A eventual tolerância da Empresa relativamente ao incumprimento de qualquer disposição dos presentes Termos pelo Cliente não constitui renúncia a direitos, nem impede a sua posterior exigência.</p>
      <p><strong>18.5.</strong> Os presentes Termos e Condições constituem o acordo integral entre a Empresa e o Cliente, prevalecendo sobre quaisquer entendimentos, comunicações ou acordos anteriores, verbais ou escritos, relativos ao mesmo objeto.</p>
    `,
  },

  // ─────────────────────────────────────── POLÍTICA DE PRIVACIDADE ────
  "politica-de-privacidade": {
    titulo: "Política de Privacidade",
    subtitulo: "Política de Privacidade e Proteção de Dados Pessoais (Lei n.º 22/11, de 17 de junho).",
    metaDescription:
      "Política de Privacidade e Proteção de Dados Pessoais da 100 Bytes, em conformidade com a Lei n.º 22/11 da República de Angola.",
    conteudo: `
      <h2>1. Enquadramento</h2>
      <p><strong>1.1.</strong> A presente Política de Privacidade e Proteção de Dados Pessoais, doravante designada por “Política de Privacidade” ou simplesmente “Política”, foi elaborada em conformidade com a legislação aplicável, nomeadamente a Lei n.º 22/11, de 17 de junho (Lei da Proteção de Dados Pessoais).</p>
      <p><strong>1.2.</strong> A presente Política aplica-se, de forma geral, à recolha e ao tratamento de dados pessoais fornecidos por clientes, fornecedores, utilizadores de páginas em redes sociais e quaisquer outros titulares de dados, incluindo, designadamente, os dados recolhidos através de formulários, documentos ou quaisquer outros meios destinados a possibilitar o contacto com a 100 BYTES – SOLUÇÕES TECNOLÓGICAS, LDA., sociedade comercial constituída ao abrigo da legislação angolana, com o número de matrícula 707-20/200817, com sede na Rua António Américo Lencastre, n.º 11, em Luanda, e titular do número de identificação fiscal 5000568651, doravante designada por “Empresa” ou “100 BYTES”.</p>
      <p><strong>1.3.</strong> A 100 BYTES – SOLUÇÕES TECNOLÓGICAS, LDA. assume o compromisso de proteger os dados pessoais de todas as pessoas com quem se relaciona, em todas as situações que envolvam o respetivo tratamento. Nesse âmbito, foi elaborada a presente Política, a qual reflete o seu compromisso com o cumprimento das normas legais aplicáveis em matéria de proteção de dados pessoais, bem como com a adoção das melhores práticas neste domínio.</p>
      <p><strong>1.4.</strong> Para efeitos de uma melhor compreensão da presente Política, as definições utilizadas correspondem às constantes da Lei n.º 22/11, de 17 de junho (Lei da Proteção de Dados Pessoais).</p>
      <h2>2. Responsável pelo Tratamento de Dados Pessoais</h2>
      <p><strong>2.1.</strong> A entidade responsável pelo tratamento dos dados pessoais, nos termos e para os efeitos da legislação aplicável em matéria de proteção de dados, é a sociedade 100 BYTES – SOLUÇÕES TECNOLÓGICAS, LDA., pessoa coletiva constituída ao abrigo da legislação angolana, com o número de matrícula 707-20/200817 e titular do número de identificação fiscal 5000568651, com sede na Rua António Américo Lencastre, n.º 11, em Luanda, República de Angola.</p>
      <p><strong>2.2.</strong> No âmbito das suas atividades, a Empresa atua na qualidade de responsável pelo tratamento, competindo-lhe determinar as finalidades e os meios de tratamento dos dados pessoais, assegurando o cumprimento das obrigações legais aplicáveis e a adoção de medidas adequadas à proteção dos direitos e liberdades dos titulares dos dados.</p>
      <h2>3. Tratamento de Dados Pessoais</h2>
      <p><strong>3.1.</strong> No âmbito da sua atividade, e em conformidade com a legislação aplicável em matéria de proteção de dados pessoais, a Empresa poderá proceder à recolha e ao tratamento das categorias de dados pessoais estritamente necessárias, adequadas e proporcionais às finalidades prosseguidas.</p>
      <p><strong>3.2.</strong> Para o efeito, poderão ser recolhidos, designadamente, os seguintes tipos de dados pessoais:</p>
      <ul class="info-alineas">
        <li>a) Dados de identificação, incluindo nome completo, número de identificação civil ou fiscal e demais elementos identificativos relevantes;</li>
        <li>b) Dados de contacto, tais como número de telefone, endereço de correio eletrónico e morada;</li>
        <li>c) Dados fiscais, financeiros e de faturação, necessários ao cumprimento de obrigações legais e à gestão da relação comercial;</li>
        <li>d) Dados relativos à relação contratual e comercial, incluindo histórico de aquisições, serviços contratados e interações com a Empresa;</li>
        <li>e) Dados técnicos, designadamente endereço IP, registos de acesso, identificadores eletrónicos e outros dados resultantes da utilização de plataformas digitais;</li>
        <li>f) Dados contidos em equipamentos entregues para efeitos de diagnóstico, reparação ou assistência técnica, na medida estritamente necessária à execução dos serviços solicitados.</li>
      </ul>
      <p><strong>3.3.</strong> A recolha dos dados pessoais é limitada ao mínimo indispensável para as finalidades específicas do tratamento, sendo a sua utilização efetuada em conformidade com os princípios da licitude, necessidade e proporcionalidade.</p>
      <h2>4. Finalidades do Tratamento de Dados Pessoais</h2>
      <p><strong>4.1.</strong> Os dados pessoais recolhidos são tratados para finalidades específicas e legítimas, de acordo com o artigo 6º e seguintes da Lei n.º 22/11, de 17 de junho, no âmbito da atividade da Empresa.</p>
      <p><strong>4.2.</strong> Para o efeito, os dados pessoais poderão ser utilizados, designadamente, para:</p>
      <ul class="info-alineas">
        <li>a) Gestão da relação com clientes, fornecedores, parceiros e demais utilizadores, incluindo a celebração, execução e acompanhamento de relações contratuais;</li>
        <li>b) Processamento de encomendas, fornecimento de produtos e prestação de serviços no domínio das tecnologias de informação;</li>
        <li>c) Cumprimento de obrigações legais, fiscais e regulamentares aplicáveis;</li>
        <li>d) Prestação de suporte técnico, assistência especializada e execução de serviços de diagnóstico, manutenção e reparação;</li>
        <li>e) Comunicação com os titulares dos dados, incluindo resposta a solicitações, envio de informações operacionais e gestão de contactos institucionais;</li>
        <li>f) Tratamento e gestão de reclamações, pedidos de informação, assistência técnica e demais interações;</li>
        <li>g) Garantia da segurança dos sistemas de informação e prevenção de fraude, utilização indevida ou atividades ilícitas;</li>
        <li>h) Envio de comunicações comerciais ou promocionais, sempre que exista fundamento legal para o efeito.</li>
      </ul>
      <p><strong>4.3.</strong> Os dados pessoais não serão tratados para finalidades distintas ou incompatíveis com aquelas que determinaram a sua recolha.</p>
      <h2>5. Fundamento do Tratamento de Dados</h2>
      <p><strong>5.1.</strong> O tratamento de dados pessoais pela 100 BYTES assenta nos seguintes fundamentos jurídicos, conforme aplicável ao contexto da sua atividade, incluindo a comercialização de produtos e prestação de serviços através de meios digitais:</p>
      <ul class="info-alineas">
        <li>a) Execução de contrato no qual o titular dos dados é parte, designadamente para efeitos de processamento de encomendas, fornecimento de produtos, prestação de serviços e gestão da relação contratual, bem como para a realização de diligências pré-contratuais a pedido do titular;</li>
        <li>b) Cumprimento de obrigações legais e regulamentares, nomeadamente em matéria fiscal, contabilística, faturação e reporte às autoridades competentes;</li>
        <li>c) Prossecução de interesses legítimos da Empresa / 100 BYTES, incluindo a gestão operacional da atividade, segurança das plataformas, prevenção de fraude, proteção de sistemas informáticos e melhoria dos serviços prestados, desde que não prevaleçam os direitos e garantias dos titulares dos dados;</li>
        <li>d) Consentimento do titular dos dados, sempre que exigido por lei, designadamente para o envio de comunicações comerciais, ações de marketing ou utilização de determinados cookies.</li>
      </ul>
      <p><strong>5.2.</strong> O fundamento jurídico aplicável a cada tratamento será determinado em função da finalidade concreta e da natureza da relação estabelecida com o titular dos dados.</p>
      <h2>6. Partilha de Dados</h2>
      <p><strong>6.1.</strong> Os dados pessoais poderão ser comunicados pela 100 BYTES a entidades terceiras, sempre que tal se revele necessário à prossecução das finalidades do tratamento, no âmbito da sua atividade de comercialização de produtos e prestação de serviços através do website.</p>
      <p><strong>6.2.</strong> Para o efeito, os dados poderão ser partilhados, designadamente, com:</p>
      <ul class="info-alineas">
        <li>a) Prestadores de serviços que atuem em nome da 100 BYTES, incluindo fornecedores de serviços tecnológicos, de alojamento, manutenção de sistemas, processamento de pagamentos ou suporte operacional;</li>
        <li>b) Operadores logísticos e entidades responsáveis pelo transporte, expedição e entrega de encomendas;</li>
        <li>c) Entidades públicas, autoridades administrativas ou judiciais, sempre que tal seja exigido por lei ou no âmbito de procedimentos legais aplicáveis.</li>
      </ul>
      <p><strong>6.3.</strong> A 100 BYTES assegura que qualquer entidade terceira com acesso a dados pessoais atua ao abrigo de obrigações contratuais adequadas, garantindo o tratamento dos dados exclusivamente para as finalidades autorizadas, em conformidade com a legislação aplicável, e com observância dos deveres de confidencialidade e segurança da informação.</p>
      <h2>7. Transferência de Dados</h2>
      <p><strong>7.1.</strong> No âmbito da sua atividade, a 100 BYTES poderá, sempre que necessário, proceder à transferência de dados pessoais para entidades localizadas fora do território da República de Angola, designadamente no contexto da utilização de serviços tecnológicos, plataformas digitais, infraestruturas de alojamento ou prestação de serviços associados à operação do website.</p>
      <p><strong>7.2.</strong> Nessas situações, a 100 BYTES assegura que as transferências são realizadas em conformidade com a legislação aplicável, garantindo a adoção de medidas adequadas destinadas a assegurar um nível de proteção dos dados pessoais equivalente ao exigido no ordenamento jurídico angolano.</p>
      <p><strong>7.3.</strong> Para o efeito, a 100 BYTES compromete-se a assegurar que as entidades destinatárias dos dados se encontram sujeitas a deveres de confidencialidade e a obrigações contratuais ou legais que garantam a segurança, integridade e proteção dos dados pessoais, bem como o respeito pelos direitos dos titulares dos dados.</p>
      <h2>8. Conservação de Dados Pessoais</h2>
      <p><strong>8.1.</strong> Os dados pessoais serão conservados pela Empresa apenas durante o período estritamente necessário à prossecução das finalidades que determinaram a sua recolha, designadamente no âmbito da gestão da relação contratual, processamento de encomendas, prestação de serviços e cumprimento de obrigações legais, fiscais e contabilísticas aplicáveis.</p>
      <p><strong>8.2.</strong> Sempre que se verifique a existência de obrigações legais específicas que imponham a conservação dos dados por um período determinado, a Empresa assegurará o cumprimento integral desses prazos, mantendo os dados apenas pelo tempo legalmente exigido.</p>
      <p><strong>8.3.</strong> Findo o período de conservação aplicável, os dados pessoais serão objeto de eliminação segura ou, quando adequado, de anonimização irreversível, garantindo que deixam de poder ser associados ao respetivo titular.</p>
      <p><strong>8.4.</strong> A Empresa poderá, ainda, conservar determinados dados pelo período necessário à declaração, exercício ou defesa de direitos em sede de procedimentos administrativos, arbitrais ou judiciais, em conformidade com a legislação aplicável.</p>
      <h2>9. Direitos dos Titulares dos Dados Pessoais</h2>
      <p><strong>9.1.</strong> Nos termos da legislação aplicável, o titular dos dados pessoais goza de um conjunto de direitos relativamente ao tratamento dos seus dados, podendo, a todo o momento e dentro dos limites legalmente estabelecidos, exercer os seguintes direitos:</p>
      <ul class="info-alineas">
        <li>a) Direito de acesso, que lhe permite obter confirmação sobre quais os dados pessoais que são objeto de tratamento, bem como aceder aos mesmos;</li>
        <li>b) Direito de retificação, que lhe permite solicitar a correção ou atualização de dados inexatos ou incompletos;</li>
        <li>c) Direito de oposição ao tratamento, nos termos legalmente previstos;</li>
        <li>d) Direito de retirar o consentimento, sempre que este constitua o fundamento do tratamento, sem prejuízo da licitude do tratamento efetuado até esse momento.</li>
      </ul>
      <p><strong>9.2.</strong> O exercício dos direitos acima referidos deverá ser efetuado mediante pedido dirigido à Empresa, através dos canais de contacto disponibilizados no website.</p>
      <p><strong>9.3.</strong> A Empresa compromete-se a apreciar e responder aos pedidos apresentados com a maior brevidade possível, em conformidade com os prazos e termos previstos na legislação aplicável, podendo, sempre que necessário, solicitar informações adicionais para efeitos de verificação da identidade do titular dos dados.</p>
      <h2>10. Segurança dos Dados</h2>
      <p><strong>10.1.</strong> A 100 BYTES adota e mantém medidas técnicas e organizativas adequadas destinadas a assegurar a proteção dos dados pessoais contra a sua destruição, perda, alteração, divulgação ou acesso não autorizado, tendo em consideração o estado da técnica, os custos de implementação, a natureza, o âmbito, o contexto e as finalidades do tratamento, bem como os riscos para os direitos e liberdades dos titulares dos dados.</p>
      <p><strong>10.2.</strong> Neste âmbito, a 100 BYTES implementa, designadamente, mecanismos de controlo de acessos, sistemas de proteção informática, procedimentos internos de segurança e políticas de confidencialidade, assegurando que o tratamento dos dados pessoais é efetuado apenas por pessoas devidamente autorizadas e no estrito cumprimento das suas funções.</p>
      <p><strong>10.3.</strong> Sem prejuízo das medidas adotadas, e atendendo à natureza das redes abertas, nomeadamente da Internet, a 100 BYTES não pode garantir a segurança absoluta das transmissões de dados ou dos sistemas de armazenamento, não podendo ser responsabilizada por acessos não autorizados que resultem de circunstâncias alheias ao seu controlo.</p>
      <h2>11. Decisões Automatizadas</h2>
      <p><strong>11.1.</strong> No âmbito da sua atividade, a 100 BYTES poderá recorrer a mecanismos de tratamento automatizado de dados pessoais para efeitos de suporte à gestão das relações contratuais, incluindo, designadamente, a organização e tratamento de informação, validação de dados, prevenção de fraude e execução de procedimentos operacionais associados à comercialização de produtos e prestação de serviços através do website.</p>
      <p><strong>11.2.</strong> Regra geral, tais tratamentos não implicam a adoção de decisões exclusivamente automatizadas que produzam efeitos jurídicos na esfera do titular dos dados ou que o afetem de forma significativa.</p>
      <p><strong>11.3.</strong> Sem prejuízo do disposto no número anterior, sempre que, de forma excecional, sejam implementados processos de decisão exclusivamente automatizada suscetíveis de produzir efeitos relevantes para o titular dos dados, a 100 BYTES assegurará a existência de mecanismos adequados que permitam:</p>
      <ul class="info-alineas">
        <li>a) A disponibilização de informação clara e adequada sobre os critérios gerais subjacentes ao processo de decisão;</li>
        <li>b) A possibilidade de o titular dos dados manifestar o seu ponto de vista;</li>
        <li>c) O direito de solicitar a intervenção humana no processo de decisão;</li>
        <li>d) O direito de contestar a decisão adotada.</li>
      </ul>
      <p><strong>11.4.</strong> A 100 BYTES compromete-se a assegurar que quaisquer processos automatizados respeitam os princípios da transparência, proporcionalidade e proteção dos direitos dos titulares dos dados, nos termos da legislação aplicável.</p>
      <h2>12. Dados em Serviços Técnicos</h2>
      <p><strong>12.1.</strong> No âmbito da prestação de serviços de diagnóstico, manutenção, reparação ou assistência técnica a equipamentos informáticos, a 100 BYTES poderá, de forma estritamente incidental e na medida do necessário à execução dos serviços solicitados, ter acesso a dados pessoais armazenados nos referidos equipamentos.</p>
      <p><strong>12.2.</strong> Nestas situações, aplicam-se as seguintes condições:</p>
      <ul class="info-alineas">
        <li>a) O Cliente é exclusivamente responsável pela realização prévia de cópias de segurança (backups) de todos os dados existentes nos equipamentos, antes da sua entrega à 100 BYTES;</li>
        <li>b) A 100 BYTES compromete-se a tratar quaisquer dados a que tenha acesso com estrito dever de confidencialidade, abstendo-se de os utilizar, reproduzir ou divulgar para fins distintos da execução dos serviços contratados;</li>
        <li>c) A 100 BYTES não garante a integridade, preservação ou recuperação de dados existentes nos equipamentos, não podendo ser responsabilizada por perdas de informação decorrentes da intervenção técnica, salvo nos casos legalmente exigíveis.</li>
      </ul>
      <p><strong>12.3.</strong> O acesso a dados pessoais no contexto descrito é limitado ao mínimo indispensável e realizado em conformidade com as obrigações legais aplicáveis e com os Termos e Condições em vigor.</p>
      <h2>13. Cookies e Tecnologias Semelhantes</h2>
      <p><strong>13.1.</strong> O website da 100 BYTES utiliza cookies e tecnologias semelhantes para assegurar o seu funcionamento, melhorar a experiência de navegação e analisar a utilização da plataforma.</p>
      <p><strong>13.2.</strong> Para informação detalhada sobre a utilização de cookies, incluindo os tipos de cookies utilizados, as respetivas finalidades e a forma de gestão das preferências, o utilizador deverá consultar a Política de Cookies disponível no website.</p>
      <h2>14. Confidencialidade</h2>
      <p><strong>14.1.</strong> A Empresa compromete-se a assegurar a confidencialidade dos dados pessoais objeto de tratamento, garantindo que os mesmos são utilizados exclusivamente para as finalidades legítimas previstas na presente Política e em conformidade com a legislação aplicável.</p>
      <p><strong>14.2.</strong> Para o efeito, a Empresa adota medidas técnicas e organizativas adequadas destinadas a prevenir o acesso não autorizado, a divulgação, a alteração ou o uso indevido dos dados pessoais, assegurando que o respetivo tratamento é realizado apenas por pessoas devidamente autorizadas e vinculadas a deveres de sigilo e confidencialidade.</p>
      <p><strong>14.3.</strong> O dever de confidencialidade mantém-se durante todo o período de tratamento dos dados pessoais e subsiste após a cessação da relação com o titular dos dados, na medida do legalmente aplicável.</p>
      <h2>15. Alterações à Política de Privacidade</h2>
      <p><strong>15.1.</strong> A 100 Bytes reserva-se o direito de, a todo o momento, proceder à revisão, atualização ou modificação da presente Política, em função de alterações legais, regulamentares, tecnológicas ou operacionais, bem como de ajustamentos decorrentes da evolução da sua atividade.</p>
      <p><strong>15.2.</strong> Quaisquer alterações serão devidamente publicadas no website oficial da 100 Bytes ou noutros canais de comunicação adequados, produzindo efeitos a partir da respetiva data de divulgação.</p>
      <p><strong>15.3.</strong> Sempre que as alterações introduzidas sejam materialmente relevantes e suscetíveis de impactar os direitos dos titulares dos dados, a 100 Bytes envidará esforços razoáveis para assegurar a sua adequada comunicação, designadamente através dos meios habitualmente utilizados na relação com os utilizadores.</p>
      <p><strong>15.4.</strong> A continuidade da utilização do website ou dos serviços disponibilizados após a entrada em vigor das alterações constitui aceitação das mesmas, sem prejuízo dos direitos legalmente conferidos aos titulares dos dados.</p>
      <h2>16. Contactos</h2>
      <p><strong>16.1.</strong> Para quaisquer questões, pedidos de esclarecimento ou exercício de direitos relacionados com a presente Política ou com o tratamento de dados pessoais, o titular dos dados poderá contactar a 100 Bytes através dos seguintes meios:</p>
      <ul class="info-alineas">
        <li>Endereço de correio eletrónico: <a href="mailto:geral@100bytes.co.ao">geral@100bytes.co.ao</a></li>
        <li>Contacto telefónico: <a href="tel:+244946920882">+244 946 920 882</a></li>
      </ul>
      <p><strong>16.2.</strong> A 100 Bytes compromete-se a assegurar o tratamento diligente de todas as comunicações recebidas, bem como a prestar resposta no prazo razoável e em conformidade com a legislação aplicável, podendo, sempre que necessário, solicitar informações adicionais com vista à verificação da identidade do requerente e à adequada tramitação do pedido.</p>
      <p><strong>16.3.</strong> Sem prejuízo do disposto no número anterior, o titular dos dados poderá igualmente recorrer aos meios administrativos ou judiciais legalmente previstos para a defesa dos seus direitos em matéria de proteção de dados pessoais.</p>
      <h2>17. Legislação Aplicável</h2>
      <p><strong>17.1.</strong> A presente Política rege-se e é interpretada de acordo com a legislação em vigor na República de Angola, designadamente a Lei n.º 22/11, de 17 de junho (Lei da Proteção de Dados Pessoais), bem como demais diplomas legais e regulamentares aplicáveis em matéria de proteção de dados e segurança da informação.</p>
      <p><strong>17.2.</strong> Sem prejuízo das disposições legais imperativas, quaisquer questões relativas à interpretação, validade ou execução da presente Política serão apreciadas à luz do ordenamento jurídico angolano.</p>
    `,
  },

  // ─────────────────────────────────────── POLÍTICA DE COOKIES ────────
  "politica-de-cookies": {
    titulo: "Política de Cookies",
    subtitulo: "Como e por que utilizamos cookies e tecnologias semelhantes no nosso website.",
    metaDescription:
      "Política de Cookies da 100 Bytes: o que são cookies, tipos utilizados, finalidades, consentimento e gestão de preferências.",
    conteudo: `
      <h2>1. Enquadramento</h2>
      <p>1.1. A presente Política de Cookies estabelece, com o devido rigor jurídico, os termos e condições que regulam a utilização de cookies e de tecnologias semelhantes no website da <strong>100 Bytes – Soluções Tecnológicas, LDA.</strong>, sociedade comercial constituída ao abrigo da legislação da República de Angola, com o número de matrícula 707-20/200817, com sede na Rua António Américo Lencastre, n.º 11, em Luanda, e titular do número de identificação fiscal 5000568651.</p>
      <p>1.2. A utilização destas tecnologias é efetuada em estrita conformidade com o regime jurídico aplicável em matéria de proteção de dados pessoais, designadamente a Lei n.º 22/11, de 17 de junho (Lei da Proteção de Dados Pessoais), bem como com os princípios da licitude, lealdade, transparência, necessidade e proporcionalidade que regem o tratamento de dados pessoais.</p>
      <p>1.3. Os cookies utilizados pela 100 Bytes têm como finalidade assegurar o regular funcionamento, segurança e integridade do website, otimizar a experiência de navegação do utilizador e permitir a recolha de informação estatística e analítica relativa à utilização da plataforma, sempre nos termos e dentro dos limites definidos na <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>
      <p>1.4. Sempre que aplicável, a utilização de cookies que não sejam estritamente necessários depende do consentimento prévio, livre, específico, informado e inequívoco do utilizador, nos termos legalmente exigidos.</p>

      <h2>2. O que são Cookies?</h2>
      <p>2.1. Para efeitos da presente Política, consideram-se cookies pequenos ficheiros de texto que são automaticamente armazenados no dispositivo terminal do utilizador (designadamente computador, smartphone ou tablet) aquando do acesso a um website.</p>
      <p>2.2. Estes ficheiros contêm um conjunto limitado de informações que permitem identificar o dispositivo do utilizador e, em determinados casos, reconhecer o mesmo em visitas subsequentes, não implicando, por si só, a identificação direta do titular dos dados, salvo quando associados a outros elementos de informação.</p>
      <p>2.3. Os cookies desempenham funções essenciais ao funcionamento eficiente das plataformas digitais, possibilitando, designadamente, a gestão de sessões, a memorização de preferências, a melhoria do desempenho do website e a otimização da experiência de navegação.</p>
      <p>2.4. A utilização de cookies pode ainda permitir a recolha de informações estatísticas e analíticas relativas à interação do utilizador com o website, contribuindo para a melhoria contínua dos serviços prestados, sempre em conformidade com a legislação aplicável em matéria de proteção de dados pessoais.</p>

      <h2>3. Tipos de Cookies Utilizados</h2>
      <p>3.1. No âmbito do funcionamento do seu website, a 100 Bytes – Soluções Tecnológicas, LDA. poderá recorrer à utilização de diferentes categorias de cookies, em função da respetiva finalidade, natureza e necessidade, nos termos da legislação aplicável.</p>
      <p>3.2. Para efeitos da presente Política, os cookies utilizados classificam-se, designadamente, nas seguintes categorias:</p>
      <h3>a) Cookies Estritamente Necessários</h3>
      <p>3.2.1. Correspondem a cookies indispensáveis para assegurar o funcionamento técnico do website e a disponibilização das suas funcionalidades essenciais, nomeadamente o acesso a áreas seguras, gestão de sessões e execução de operações solicitadas pelo utilizador.</p>
      <p>3.2.2. A utilização destes cookies não depende de consentimento do utilizador, por se revelarem estritamente necessários à prestação do serviço solicitado.</p>
      <h3>b) Cookies de Desempenho e Análise</h3>
      <p>3.2.3. Destinam-se à recolha de informações de natureza estatística e analítica sobre a forma como o website é utilizado, incluindo, designadamente, páginas visitadas, tempo de permanência e eventuais erros de navegação.</p>
      <p>3.2.4. Estes cookies permitem à 100 Bytes monitorizar o desempenho da plataforma, identificar oportunidades de melhoria e otimizar a experiência do utilizador.</p>
      <h3>c) Cookies de Funcionalidade</h3>
      <p>3.2.5. Permitem memorizar escolhas e preferências do utilizador, tais como idioma, localização ou configurações personalizadas, com vista a proporcionar uma navegação mais eficiente e adaptada às suas necessidades.</p>
      <p>3.2.6. A desativação destes cookies poderá afetar determinadas funcionalidades do website, limitando a personalização da experiência de utilização.</p>
      <h3>d) Cookies de Marketing e Publicidade</h3>
      <p>3.2.7. Têm como finalidade a apresentação de conteúdos, campanhas e comunicações comerciais mais relevantes para o utilizador, com base nos seus interesses e comportamentos de navegação.</p>
      <p>3.2.8. A utilização destes cookies depende do consentimento prévio, expresso e informado do utilizador, nos termos da legislação aplicável em matéria de proteção de dados pessoais.</p>
      <p>3.3. A 100 Bytes compromete-se a utilizar exclusivamente cookies adequados, pertinentes e limitados ao estritamente necessário para as finalidades prosseguidas, em conformidade com os princípios da necessidade, proporcionalidade e minimização de dados.</p>

      <h2>4. Finalidades da Utilização de Cookies</h2>
      <p>4.1. Os cookies utilizados pela 100 Bytes – Soluções Tecnológicas, LDA. destinam-se a assegurar o regular funcionamento, a segurança e a eficiência do website, bem como a otimização da experiência de navegação dos utilizadores, no estrito respeito pelas disposições legais aplicáveis.</p>
      <p>4.2. Em particular, os cookies poderão ser utilizados para as seguintes finalidades:</p>
      <p>4.2.1. Garantir o correto funcionamento técnico do website, incluindo a gestão de sessões, autenticação de utilizadores e execução de funcionalidades essenciais;</p>
      <p>4.2.2. Assegurar a proteção, integridade e segurança dos sistemas de informação, incluindo a prevenção de acessos não autorizados, utilização indevida ou atividades ilícitas;</p>
      <p>4.2.3. Melhorar a experiência de navegação do utilizador, através da adaptação de conteúdos, memorização de preferências e personalização da interação com a plataforma;</p>
      <p>4.2.4. Proceder à análise estatística e monitorização do desempenho do website, permitindo a avaliação de padrões de utilização, identificação de falhas técnicas e implementação de melhorias contínuas;</p>
      <p>4.2.5. Apoiar a gestão operacional da atividade da Empresa, incluindo a otimização de processos internos e a melhoria dos serviços disponibilizados;</p>
      <p>4.2.6. Permitir, quando aplicável e mediante consentimento prévio do utilizador, o envio de comunicações comerciais, promocionais ou institucionais adequadas ao perfil e interesses do utilizador.</p>
      <p>4.3. O tratamento de dados pessoais realizado através de cookies assenta em fundamentos jurídicos devidamente legitimados, designadamente na execução de contrato ou diligências pré-contratuais, na prossecução de interesses legítimos da Empresa e, quando legalmente exigido, no consentimento prévio, livre, específico, informado e inequívoco do titular dos dados.</p>
      <p>4.4. Em qualquer circunstância, a 100 Bytes assegura que os dados recolhidos através de cookies são adequados, pertinentes e limitados ao estritamente necessário para as finalidades prosseguidas, em conformidade com os princípios da licitude, necessidade e proporcionalidade consagrados na legislação aplicável.</p>

      <h2>5. Consentimento</h2>
      <p>5.1. A utilização de cookies que não sejam estritamente necessários ao funcionamento do website depende do consentimento prévio, livre, específico, informado e inequívoco do utilizador, nos termos da legislação aplicável em matéria de proteção de dados pessoais.</p>
      <p>5.2. O consentimento referido no número anterior é solicitado aquando da primeira visita ao website, através de mecanismo adequado que permita ao utilizador aceitar, recusar ou configurar, de forma granular, as categorias de cookies a utilizar.</p>
      <p>5.3. A ausência de consentimento relativamente a cookies não essenciais não compromete o acesso ao website, podendo, contudo, limitar determinadas funcionalidades ou a personalização da experiência de navegação.</p>
      <p>5.4. O utilizador poderá, a qualquer momento, retirar, alterar ou renovar o seu consentimento, através das configurações de cookies disponibilizadas no website ou mediante as opções do seu navegador, sem prejuízo da licitude do tratamento efetuado com base no consentimento previamente concedido.</p>
      <p>5.5. A 100 Bytes assegura o registo e a gestão adequada das preferências de consentimento, garantindo o respeito contínuo pelas escolhas do utilizador, em conformidade com os princípios da transparência, responsabilidade e conformidade legal.</p>

      <h2>6. Gestão de Cookies</h2>
      <p>6.1. O utilizador dispõe da faculdade de, a qualquer momento, configurar o seu navegador de Internet de forma a permitir, recusar ou eliminar, total ou parcialmente, os cookies armazenados no respetivo dispositivo, nos termos das funcionalidades disponibilizadas pelo fornecedor do navegador.</p>
      <p>6.2. As configurações referidas no número anterior podem ser ajustadas através das opções de privacidade e segurança do navegador, permitindo ao utilizador exercer um controlo efetivo sobre a utilização de cookies, incluindo a sua desativação ou remoção.</p>
      <p>6.3. Sem prejuízo do disposto nos números anteriores, a desativação, limitação ou bloqueio de cookies, designadamente daqueles que sejam estritamente necessários, poderá comprometer o correto funcionamento do website, afetar a disponibilidade de determinadas funcionalidades ou prejudicar a qualidade da experiência de navegação.</p>
      <p>6.4. A 100 Bytes não poderá ser responsabilizada por quaisquer constrangimentos, falhas de desempenho ou limitações de acesso ao website decorrentes da configuração de cookies efetuada pelo utilizador, sempre que tais situações resultem da desativação ou restrição dos mesmos.</p>
      <p>6.5. Para uma gestão mais granular e informada, o utilizador poderá ainda recorrer às ferramentas de gestão de preferências de cookies disponibilizadas no próprio website, quando aplicável, sem prejuízo das opções adicionais oferecidas pelo navegador utilizado.</p>

      <h2>7. Cookies de Terceiros</h2>
      <p>7.1. O website da 100 Bytes – Soluções Tecnológicas, LDA. poderá recorrer à utilização de cookies de entidades terceiras, no âmbito da prestação de serviços tecnológicos, ferramentas de análise, soluções de suporte operacional ou outras funcionalidades necessárias ao regular funcionamento da plataforma.</p>
      <p>7.2. Para efeitos do disposto no número anterior, consideram-se cookies de terceiros aqueles que são instalados e geridos por entidades distintas da 100 Bytes, podendo implicar a recolha e tratamento de dados por essas entidades, nos termos das respetivas políticas de privacidade e de cookies.</p>
      <p>7.3. A utilização de cookies de terceiros destina-se, designadamente, à análise de desempenho, monitorização de tráfego, otimização de conteúdos, reforço da segurança e disponibilização de funcionalidades adicionais ao utilizador.</p>
      <p>7.4. A 100 Bytes assegura que a utilização de tais cookies ocorre no estrito cumprimento das obrigações legais aplicáveis, nomeadamente em matéria de proteção de dados pessoais, garantindo que as entidades terceiras se encontram vinculadas por deveres contratuais de confidencialidade, segurança e tratamento adequado dos dados.</p>
      <p>7.5. Sempre que legalmente exigido, a instalação de cookies de terceiros dependerá do consentimento prévio, livre, específico, informado e inequívoco do utilizador, nos termos da legislação em vigor.</p>
      <p>7.6. A 100 Bytes não se responsabiliza pelas práticas de tratamento de dados levadas a cabo por entidades terceiras, recomendando-se ao utilizador a consulta das respetivas políticas de privacidade e de cookies para obtenção de informação detalhada sobre o tratamento dos seus dados pessoais.</p>

      <h2>8. Conservação dos Dados</h2>
      <p>8.1. Os dados pessoais recolhidos através da utilização de cookies serão conservados pela 100 Bytes – Soluções Tecnológicas, LDA. exclusivamente pelo período estritamente necessário à prossecução das finalidades que determinaram a respetiva recolha, em conformidade com os princípios da necessidade, proporcionalidade e limitação da conservação previstos na legislação aplicável.</p>
      <p>8.2. O período de conservação poderá variar em função da natureza e finalidade específica de cada categoria de cookie, distinguindo-se, designadamente, entre cookies de sessão, que são automaticamente eliminados após o encerramento da sessão de navegação, e cookies persistentes, que permanecem armazenados por um período definido ou até à sua eliminação pelo utilizador.</p>
      <p>8.3. Sempre que existam obrigações legais ou regulamentares que imponham a conservação dos dados por um período mínimo determinado, a 100 Bytes assegurará o cumprimento integral desses prazos, limitando a conservação ao estritamente necessário para esse efeito.</p>
      <p>8.4. Decorrido o período de conservação aplicável, os dados pessoais serão objeto de eliminação segura ou, quando adequado, de anonimização irreversível, de modo a garantir que deixam de poder ser associados ao respetivo titular.</p>
      <p>8.5. A 100 Bytes compromete-se a adotar medidas técnicas e organizativas adequadas para assegurar que os dados não sejam conservados por períodos superiores ao necessário, garantindo o cumprimento rigoroso das obrigações legais em matéria de proteção de dados pessoais na República de Angola.</p>

      <h2>9. Alterações à Política de Cookies</h2>
      <p>9.1. A 100 Bytes – Soluções Tecnológicas, LDA. reserva-se o direito de, a todo o tempo e sem necessidade de aviso prévio, proceder à revisão, atualização ou modificação da presente Política de Cookies, sempre que tal se revele necessário em virtude de alterações legais, regulamentares, tecnológicas ou operacionais, ou ainda em função da evolução da sua atividade.</p>
      <p>9.2. Quaisquer alterações à presente Política serão devidamente publicadas no website oficial da 100 Bytes, produzindo efeitos a partir da data da respetiva divulgação, salvo disposição em contrário.</p>
      <p>9.3. Sempre que as alterações introduzidas sejam materialmente relevantes e suscetíveis de impactar os direitos dos utilizadores, a 100 Bytes envidará esforços razoáveis para assegurar a sua adequada comunicação, designadamente através dos meios habitualmente utilizados no relacionamento com os utilizadores.</p>
      <p>9.4. A continuidade da utilização do website após a entrada em vigor das alterações constitui aceitação das mesmas, sem prejuízo dos direitos legalmente conferidos aos utilizadores, nomeadamente no que respeita à gestão de consentimentos e preferências relativas à utilização de cookies.</p>
      <p>9.5. Recomenda-se ao utilizador a consulta periódica da presente Política de Cookies, de modo a manter-se informado sobre os termos aplicáveis à utilização destas tecnologias.</p>

      <h2>10. Contactos</h2>
      <p>10.1. Para quaisquer questões, pedidos de esclarecimento ou exercício de direitos relacionados com a presente Política de Cookies, bem como com o tratamento de dados pessoais efetuado pela 100 Bytes – Soluções Tecnológicas, LDA., o utilizador poderá contactar a Empresa através dos seguintes meios:</p>
      <p>10.1.1. Endereço de correio eletrónico: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      <p>10.1.2. Contacto telefónico: <a href="tel:${tel(SEDE_TEL)}">${SEDE_TEL}</a></p>
      <p>10.2. A 100 Bytes compromete-se a assegurar o tratamento diligente de todas as comunicações recebidas, bem como a prestar resposta no mais curto prazo possível, em conformidade com os prazos e termos previstos na legislação aplicável.</p>
      <p>10.3. Sempre que se revele necessário, a Empresa poderá solicitar informações adicionais com vista à verificação da identidade do requerente, garantindo que o exercício de direitos é efetuado de forma segura e em conformidade com as disposições legais aplicáveis.</p>
      <p>10.4. Sem prejuízo do disposto nos números anteriores, o utilizador poderá ainda recorrer aos meios administrativos ou judiciais legalmente previstos para a defesa dos seus direitos em matéria de proteção de dados pessoais, nos termos da legislação em vigor na República de Angola.</p>

      <h2>11. Legislação Aplicável</h2>
      <p>11.1. A presente Política de Cookies rege-se e é interpretada em conformidade com o ordenamento jurídico vigente na República de Angola, designadamente com a Lei n.º 22/11, de 17 de junho (Lei da Proteção de Dados Pessoais), bem como com as demais disposições legais e regulamentares aplicáveis em matéria de proteção de dados pessoais, privacidade e comunicações eletrónicas.</p>
      <p>11.2. Em tudo o que não se encontre expressamente previsto na presente Política, aplicar-se-ão subsidiariamente as normas legais em vigor, bem como os princípios gerais de direito, com especial relevância para os princípios da licitude, lealdade, transparência, necessidade e proporcionalidade no tratamento de dados pessoais.</p>
      <p>11.3. A interpretação, validade e execução da presente Política deverão ser efetuadas à luz do quadro normativo angolano, competindo às entidades e tribunais competentes da República de Angola dirimir quaisquer questões ou litígios emergentes da sua aplicação, sem prejuízo das disposições legais imperativas em contrário.</p>
    `,
  },
};

/** Acordeão de FAQ a partir de uma lista [pergunta, resposta]. */
function faq(items) {
  return items
    .map(function (it) {
      return (
        '<div class="faq-item">' +
        '<button type="button" class="faq-q">' + it[0] +
        ' <i class="fas fa-chevron-down"></i></button>' +
        '<div class="faq-a"><div class="faq-a__in">' + it[1] + "</div></div></div>"
      );
    })
    .join("");
}

module.exports = { paginas };
