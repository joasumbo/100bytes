# 100bytes

## O que é
Monorepo da plataforma **100bytes**: loja online (SSR), API e painel administrativo.

## Estrutura
- **`frontend/`** — loja (Express + EJS, template Electro) → `http://localhost:3030`
- **`Backend/`** — API (**NestJS** + Prisma + PostgreSQL) → `http://localhost:3001`
- **`admin/`** — painel administrativo (Next.js + Tailwind + Prisma) → `http://localhost:3000`
- **`TEMPLATE/`** — ficheiros de referência do template original

O `frontend` consome os dados da API do `Backend`.

## Estado — ATENÇÃO ⚠️
- Repositório: `https://github.com/joasumbo/100bytes.git` (branch `main`).
- Último commit enviado: **02/07/2026** — `fix(frontend): ensure catalog cache per request (serverless-safe)`.
- **8 ficheiros por commitar** (trabalho que só existe aqui, ainda não está no GitHub):
  - `admin/app/pedidos/page.tsx` (modificado)
  - `frontend/server.js`, `frontend/.gitignore`, `frontend/.vercelignore` (modificados)
  - `frontend/data/paginas.js` e `frontend/views/pagina-info.ejs` (**novos**)
  - `frontend/views/partials/_footer.ejs` (modificado)
  - `Backend/check_orders.js` (**novo**, não rastreado)

Parece trabalho a meio sobre **páginas informativas** na loja e **pedidos** no admin.
Rever com `git status` e `git diff` antes de continuar.

## Como correr
```bash
# Loja
cd frontend && npm install && npm run dev      # :3030

# API
cd Backend && npm install && npm run start:dev # :3001

# Admin
cd admin && npm install && npm run dev         # :3000
```

## Dependências a instalar
- **Node.js 20+**, **npm 10+**
- **PostgreSQL** (usado pelo `Backend` e pelo `admin`, ambos via Prisma)

## O que falta / próximos passos
- Rever e commitar as 8 alterações pendentes.
- Concluir as páginas informativas (`paginas.js` / `pagina-info.ejs`) na loja.
- Perceber o que é o `Backend/check_orders.js` (script solto, ainda não commitado).
