# 100bytes — Tarefas pendentes

> Levantado a 26/07/2026, a partir da ata de 12/07/2026 e da auditoria ao branch
> `feat/ata-12-07-ajustes-loja`. Ordenado por prioridade.

---

## 🔴 EM CURSO — Migração da média para o novo R2

Sair do bucket `100group` (servido por `cdn100ka.sysvenus.com`) para um bucket
próprio, com domínio próprio. Remove a dependência do domínio `sysvenus.com`.

| | Origem | Destino |
| --- | --- | --- |
| Bucket | `100group` | `100bytes` |
| CDN | `cdn100ka.sysvenus.com` | `cdn.100bytes.co.ao` |
| Endpoint S3 | `617796feeed88a3df6e4869f5b727172.r2.cloudflarestorage.com` | *(mesmo — mesma conta Cloudflare)* |

Passos:

- [ ] Testar ligação ao bucket novo com as credenciais S3 novas
- [ ] Mapear toda a média: objetos no bucket, URLs guardados na base de dados e
      referências fixas no código (logótipos, slides, imagens de páginas)
- [ ] Copiar os objetos de `100group` para `100bytes`
- [ ] Ligar o domínio `cdn.100bytes.co.ao` ao bucket novo (DNS na Cloudflare)
- [ ] Atualizar `CDN_URL`, `R2_BUCKET` e credenciais nos 3 projetos Vercel
- [ ] Reescrever os URLs guardados na base de dados (`cdn100ka.sysvenus.com` → `cdn.100bytes.co.ao`)
- [ ] Validar o site inteiro com a média a vir do CDN novo
- [ ] Só depois: manter o bucket antigo em modo leitura durante um período de segurança

---

## 🟠 Bloqueio de merge — branch `feat/ata-12-07-ajustes-loja`

- [ ] **Corrigir erro de sintaxe** em `admin/app/pedidos/page.tsx:234`
      — abre `<Fragment key={o.code}>` (linha 159) e fecha `</>`. O build do
      admin falha. Trocar por `</Fragment>`.
- [ ] Voltar a publicar os previews e confirmar que os 3 projetos compilam
- [ ] Fazer merge para `main` (é fast-forward, sem conflitos)

---

## 🟡 Ata 12/07 — pontos que ficaram por fazer

Quase todos na página de apoio ao cliente / contacto.

- [ ] **Rodapé:** ícones das formas de pagamento (Multicaixa Express,
      Referência, IBAN, Visa)
- [ ] **Rodapé:** etiqueta fixa "Solução de faturação Winmax 4"
- [ ] **Apoio ao cliente:** horário de funcionamento da loja
- [ ] **Apoio ao cliente:** indicador visual verde de "aberto agora"
- [ ] **Formulário de contacto:** permitir anexos JPG e PDF
- [ ] **Páginas "Lojas" e "Sobre nós":** imagem real da loja 1
      *(depende do ficheiro que o André tem no OneDrive)*

### A confirmar com o André

- [ ] O email de suporte é `geral@100bytes.com` (como na ata) ou
      `geral@100bytes.co.ao` (como está no código)? O `.co.ao` parece o correto.
- [ ] Layout de referência para a página de contacto *(André ia enviar o link)*

---

## 🟢 Correções de código encontradas na auditoria

- [ ] `bestSellers()` rebenta com `limit` não numérico:
      `parseInt("abc")` → `NaN` → o Prisma rejeita o `take`.
      `/api/products/bestsellers?limit=abc` devolve `500`. Falta um `|| 24`.
- [ ] Decidir: o ranking de mais vendidos conta itens de encomendas
      **canceladas**. Uma encomenda grande cancelada inflaciona o ranking.
- [ ] `frontend/public/index.html` está desatualizado (ainda tem
      `comercial@100bytes.co.ao`). Não é servido — a rota `/` usa EJS — mas
      convém apagar para não confundir.
- [ ] **Rodar `JWT_SECRET` e `AUTH_SECRET`.** São frases previsíveis de 37
      caracteres. O `JWT_SECRET` é partilhado entre frontend e backend, por isso
      a rotação tem de ser simultânea nos dois + redeploy. Termina as sessões.

---

## 🔵 Integração Winmax — bloqueada

- [ ] Receber credenciais dos web services do Winmax *(André / Dr. Paulo)*
- [ ] Receber ficheiro exportado com produtos e tabelas *(André)*
- [ ] Estudar a API e planear a migração dos ~1.290 artigos
      *(só produtos com stock positivo)*
- [ ] Sistema de alertas para produtos migrados sem imagem
- [ ] Receber cronograma completo de categorias e subcategorias *(André)*

---

## ⚪ Migração Vercel — resto da conta antiga

A conta antiga (`joasumbogmailcoms-projects`) está suspensa com
`402 DEPLOYMENT_DISABLED`. Já migrados: `snaptie`, `100bytes`,
`100bytes-admin`, `100bytes-backend`.

- [ ] **Blob store `sysvenus-curriculos`** — currículos reais na conta antiga.
      Perdem-se se a conta for apagada. Migrar antes de qualquer limpeza.
- [ ] Restantes 23 projetos (`inpulse-website`, `rentum`, `qrcode`, `web`/sysvenus,
      `store-inpulse`, `xava-*`, `imocoach-*`, `100-group-*`, `dundula`, etc.)
- [ ] Depois de tudo validado: apagar os projetos antigos
