require("dotenv").config();
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { createProxyMiddleware, fixRequestBody } = require("http-proxy-middleware");

// O express.json() já leu o corpo dos pedidos JSON: o proxy tem de o voltar a escrever.
// Só para JSON/formulário simples; envios de ficheiros (multipart) passam intactos.
function reenviarCorpo(proxyReq, req) {
  const tipo = String(req.headers["content-type"] || "");
  if (tipo.includes("application/json") || tipo.includes("application/x-www-form-urlencoded")) fixRequestBody(proxyReq, req);
}
const { getCategoriasDestaque, getRootCategories, getAllCategories, findCategoryBySlug, getCategoryBySlug, getTopCategories } = require("./api/categories");
const { getVitrine, getDestaques, getSemelhantes, searchProducts, getComplementos, getFeatured, getOnSale, getNewest, getProductById, getRelated, getByCategory, getProductsPaged, getBestSellers, NOVIDADE_MS } = require("./api/products");
const { getBrands } = require("./api/brands");
const { paginas } = require("./data/paginas");
const seo = require("./seo");
const { reportError } = require("./api/reporter");

const app = express();
const PORT = process.env.PORT || 3030;
const PUBLIC_DIR = path.join(__dirname, "public");

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3001";
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// EJS como view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.json());
app.use(seo.dominioUnico);
app.use(express.static(PUBLIC_DIR, { index: false }));
app.use(seo.padrao);

// Cor do cabeçalho: escuro por omissão; ?tema=laranja | branco só para comparar.
app.use((req, res, next) => {
  const t = req.query.tema;
  res.locals.headerTema = t === "laranja" ? t : t === "branco" ? "" : "escuro";
  next();
});
app.use(cookieParser());

// ── MODO MANUTENÇÃO ("site em construção") ──
// Se MAINTENANCE_MODE=on, mostra a página de manutenção a todos, EXCETO:
//  - quem está autenticado no admin (cookie admin_token válido, partilhado no domínio)
//  - quem tem o cookie de pré-visualização (via link secreto /preview/<token>)
const MAINTENANCE_BYPASS = process.env.MAINTENANCE_BYPASS || "";
const maintenanceOn = () => String(process.env.MAINTENANCE_MODE || "").toLowerCase() === "on";

function isAdminLoggedIn(req) {
  const t = req.cookies && req.cookies.admin_token;
  if (!t) return false;
  try { jwt.verify(t, JWT_SECRET); return true; } catch { return false; }
}

// Link secreto de pré-visualização: ativa/desativa o acesso à loja em manutenção
app.get("/preview/:token", (req, res) => {
  if (MAINTENANCE_BYPASS && req.params.token === MAINTENANCE_BYPASS) {
    res.cookie("site_preview", MAINTENANCE_BYPASS, {
      httpOnly: true, sameSite: "lax", path: "/",
      maxAge: 1000 * 60 * 60 * 24 * 365,
      secure: process.env.NODE_ENV === "production",
    });
    return res.redirect("/");
  }
  return res.status(404).send("Nao encontrado");
});
app.get("/preview-sair", (req, res) => {
  res.clearCookie("site_preview", { path: "/" });
  res.redirect("/");
});

app.use((req, res, next) => {
  if (!maintenanceOn()) return next();
  if (isAdminLoggedIn(req)) return next();
  if (MAINTENANCE_BYPASS && req.cookies && req.cookies.site_preview === MAINTENANCE_BYPASS) return next();
  res.status(503);
  res.set("Retry-After", "3600");
  return res.render("manutencao");
});

// Middleware que verifica JWT do cliente e passa para EJS
app.use((req, res, next) => {
  const token = req.cookies.customer_token;
  let currentCustomer = null;

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.type === "customer") {
        currentCustomer = { id: decoded.sub, name: decoded.name, email: decoded.email };
      }
    } catch (e) {
      // Token inválido ou expirado — continua sem customer
    }
  }

  res.locals.currentCustomer = currentCustomer;
  // Árvore de categorias para a janela "Categorias" do cabeçalho (todas as páginas)
  res.locals.catalogo = cache.catalogo || [];
  next();
});

/**
 * Categorias com produtos, em árvore (raiz → subcategorias), ordenadas pelo número de produtos.
 * As categorias sem produtos (antigas, criadas à mão) ficam de fora.
 */
function montarCatalogo(todas) {
  const CDN = process.env.CDN_URL || "https://cdn.100bytes.co.ao";
  const n = (c) => (c._count && c._count.products) || 0;
  const img = (c) => (c.imageKey ? CDN + "/" + c.imageKey : null);
  const filhos = (id) => todas.filter((c) => c.parentId === id);
  const total = (c) => n(c) + filhos(c.id).reduce((s, f) => s + total(f), 0);
  // imagem própria ou, se não tiver, a da subcategoria (de qualquer nível) com mais produtos
  const imagem = (c) =>
    img(c) ||
    filhos(c.id)
      .sort((a, b) => total(b) - total(a))
      .map(imagem)
      .find(Boolean) ||
    null;
  return todas
    .filter((c) => !c.parentId)
    .map((r) => {
      const subs = filhos(r.id)
        .map((c) => ({ name: c.name, slug: c.slug, count: total(c), image: imagem(c) }))
        .filter((c) => c.count > 0)
        .sort((a, b) => b.count - a.count);
      return { name: r.name, slug: r.slug, count: total(r), image: imagem(r), children: subs };
    })
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count);
}

// Cache de dados — refresca a cada 5 minutos
const DEFAULT_FREE_SHIPPING = 200000; // Kz — acordado com o cliente em 12/07/2026
let cache = { categories: [], allCategories: [], featured: [], onSale: [], newest: [], tabsData: { topCats: [], byCategory: {} }, brands: [], sliders: [], freeShippingThreshold: DEFAULT_FREE_SHIPPING, testimonials: [], fetchedAt: 0 };
const CACHE_TTL = 5 * 60 * 1000; // 5 minutos

// Formata um valor em Kwanzas (sem casas decimais) para os textos de montra.
function formatKz(value) {
  return Number(value).toLocaleString("pt-PT", { maximumFractionDigits: 0 }) + " Kz";
}

async function refreshCache() {
  try {
    const [categories, allCategories, featured, onSale, newest, topCats, brands, slidersRes, shippingRes, testimonialsRes, vitrine] = await Promise.all([
      getRootCategories(12),
      getAllCategories(),
      getFeatured(),
      getOnSale(),
      getNewest(),
      getTopCategories(6),
      getBrands(),
      fetch(`${BACKEND_URL}/api/content/home-sliders`).then((r) => r.json()).catch(() => null),
      fetch(`${BACKEND_URL}/api/content/shipping`).then((r) => r.json()).catch(() => null),
      fetch(`${BACKEND_URL}/api/content/testimonials`).then((r) => r.json()).catch(() => null),
      getVitrine(),
    ]);

    const threshold = Number(shippingRes?.entry?.data?.freeShippingThreshold);
    const freeShippingThreshold = Number.isFinite(threshold) && threshold > 0 ? threshold : DEFAULT_FREE_SHIPPING;

    const testimonials = Array.isArray(testimonialsRes?.entry?.data?.testimonials)
      ? testimonialsRes.entry.data.testimonials
      : [];

    // Buscar produtos para cada tab de categoria em paralelo
    const catProducts = await Promise.all(topCats.map((cat) => getByCategory(cat.id, 8)));
    const byCategory = { all: newest };
    topCats.forEach((cat, i) => { byCategory[cat.id] = catProducts[i]; });

    const sliders = (slidersRes?.entry?.data ?? [])
      .filter((s) => s.active)
      .sort((a, b) => a.order - b.order);

    const redirects = await fetch(`${BACKEND_URL}/api/categories/redirects`)
      .then((r) => r.json())
      .then((d) => Object.fromEntries((d.redirects || []).map((x) => [x.fromSlug, x.toSlug])))
      .catch(() => cache.redirects || {});
    cache = { redirects, catalogo: montarCatalogo(allCategories), categories, allCategories, featured, onSale, newest, tabsData: { topCats, byCategory }, vitrine, brands, sliders, freeShippingThreshold, testimonials, fetchedAt: Date.now() };
    console.log(`[cache] ${categories.length} cat-raiz, ${allCategories.length} cat-total, ${featured.length} destaque, ${onSale.length} oferta, ${sliders.length} slides`);
  } catch (e) {
    console.error("[cache] Erro ao carregar:", e.message);
  }
}

// Garante a cache populada por pedido. Necessário em serverless (Vercel), onde
// o processo congela entre pedidos e o setInterval não corre: sem isto o
// catálogo fica vazio (0 produtos) num cold start.
async function ensureCache() {
  if (Date.now() - cache.fetchedAt > CACHE_TTL) {
    try { await refreshCache(); } catch (e) { /* mantém a cache anterior */ }
  }
}

refreshCache();
setInterval(refreshCache, CACHE_TTL);

// ── ROTAS DE API LOCAL (antes do proxy, para não serem interceptadas) ──

// Força refresh imediato do cache (chamar após publicar conteúdo)
app.get("/api/cache-refresh", async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  try {
    await refreshCache();
    res.json({ ok: true, fetchedAt: new Date(cache.fetchedAt).toISOString() });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Oferta do Dia — produto mais barato
app.get("/api/oferta-do-dia", async (req, res, next) => {
  try {
    const { products } = await getProductsPaged({ page: 1, perPage: 1, sortBy: "salePrice", sortOrder: "asc" });
    if (!products || products.length === 0) return res.status(404).json({ error: "Sem produtos" });
    res.json(products[0]);
  } catch (e) {
    next(e);
  }
});

// Top 100 Ofertas — paginado
app.get("/api/top100", async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const data = await getProductsPaged({ page, perPage: 20, sortBy: "salePrice", sortOrder: "asc" });
    res.json(data);
  } catch (e) {
    next(e);
  }
});

function rewriteAuthCookieForLocal(proxyRes) {
  const setCookie = proxyRes.headers["set-cookie"];
  if (!Array.isArray(setCookie)) return;
  proxyRes.headers["set-cookie"] = setCookie.map((cookie) =>
    cookie.replace(/;\s*Secure/gi, "")
  );
}

function extractTokenFromSetCookie(setCookieHeader) {
  const headers = Array.isArray(setCookieHeader) ? setCookieHeader : [setCookieHeader];
  const authCookie = headers.find((cookie) => cookie && cookie.startsWith("customer_token="));
  if (!authCookie) return null;
  const match = authCookie.match(/^customer_token=([^;]+)/);
  return match ? match[1] : null;
}

function setLocalCustomerCookie(res, token) {
  res.cookie("customer_token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 30,
    secure: false,
  });
}

async function forwardCustomerAuth(req, res, endpoint) {
  const response = await fetch(`${BACKEND_URL}/api/customers/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(req.headers.cookie ? { cookie: req.headers.cookie } : {}),
    },
    body: JSON.stringify(req.body || {}),
  });

  const data = await response.json().catch(() => ({ message: "Erro inesperado." }));

  if (!response.ok) {
    return res.status(response.status).json(data);
  }

  const token = extractTokenFromSetCookie(response.headers.get("set-cookie"));
  if (token) {
    setLocalCustomerCookie(res, token);
  }

  return res.status(response.status).json(data);
}

// ── ORDERS ────────────────────────────────────────────────────────────
// As encomendas são agora persistidas na base de dados pelo backend NestJS.
//   POST /api/orders                        → criado no backend (desconta stock)
//   GET/PATCH/DELETE /api/admin/orders/...   → backend (protegido por admin)
//   GET /api/customers/orders                → backend (sessão de cliente)
// GET/PATCH/DELETE /api/admin/orders e GET /api/customers/orders são
// encaminhados pelos proxies /api/customers e /api/** definidos mais abaixo.
// O POST de criação é reencaminhado aqui explicitamente porque o proxy não
// reenvia o corpo JSON já consumido pelo express.json().
app.post("/api/orders", async (req, res) => {
  try {
    const r = await fetch(`${BACKEND_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(req.headers.cookie ? { cookie: req.headers.cookie } : {}),
        ...(req.headers["x-session-id"] ? { "x-session-id": String(req.headers["x-session-id"]) } : {}),
      },
      body: JSON.stringify(req.body || {}),
    });
    const data = await r.json().catch(() => ({ message: "Erro inesperado." }));
    return res.status(r.status).json(data);
  } catch (e) {
    console.error("[orders] Erro ao reencaminhar:", e.message);
    return res.status(500).json({ message: "Erro de ligação ao servidor. Tente novamente." });
  }
});

// Converte a encomenda do backend para o formato esperado pelos templates EJS.
function mapOrder(o) {
  if (!o) return null;
  return {
    code: o.code,
    reference: o.code,
    status: o.status,
    total: o.total,
    subtotal: o.subtotal,
    shipping: o.shipping,
    createdAt: o.createdAt,
    customer: { name: o.customerName, email: o.customerEmail, phone: o.customerPhone },
    delivery: { province: o.province, city: o.city, address: o.address, notes: o.notes },
    items: (o.items || []).map(function (i) {
      return { name: i.name, price: i.unitPrice, priceFormatted: i.priceFormatted, qty: i.qty, image: i.image };
    }),
  };
}

async function fetchOrderByCode(code) {
  try {
    const r = await fetch(`${BACKEND_URL}/api/orders/${encodeURIComponent(code)}`);
    if (!r.ok) return null;
    const data = await r.json();
    return mapOrder(data.order);
  } catch (e) {
    return null;
  }
}

app.post("/api/customers/register", async (req, res, next) => {
  try {
    return await forwardCustomerAuth(req, res, "register");
  } catch (e) {
    return next(e);
  }
});

app.post("/api/customers/login", async (req, res, next) => {
  try {
    return await forwardCustomerAuth(req, res, "login");
  } catch (e) {
    return next(e);
  }
});

app.post("/api/customers/logout", async (req, res) => {
  res.clearCookie("customer_token", { path: "/" });
  return res.json({ ok: true });
});

// Proxy /api/customers/* → Backend NestJS (com credentials/cookies)
app.use(
  "/api/customers",
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    pathFilter: "/api/customers/**",
    on: {
      proxyReq: (proxyReq, req) => {
        // Passa cookies do cliente para o backend
        if (req.headers.cookie) {
          proxyReq.setHeader("cookie", req.headers.cookie);
        }
        // o express.json() já leu o corpo: voltar a escrevê-lo (PATCH/POST de perfil)
        reenviarCorpo(proxyReq, req);
      },
      proxyRes: (proxyRes) => {
        // Em localhost (HTTP), remove Secure para o browser aceitar customer_token.
        rewriteAuthCookieForLocal(proxyRes);
      },
    },
  })
);

// Entrar com Google → Backend (X-Forwarded-Host/Proto para o redirect_uri; cookie no domínio da loja)
app.use(
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    xfwd: true,
    pathFilter: (path) => path === "/api/auth/google" || path.startsWith("/api/auth/google/") || path.startsWith("/api/auth/google?"),
    on: {
      proxyReq: (proxyReq, req) => {
        if (req.headers.cookie) proxyReq.setHeader("cookie", req.headers.cookie);
      },
      proxyRes: (proxyRes) => rewriteAuthCookieForLocal(proxyRes),
    },
  })
);

// ── COMPORTAMENTO: eventos do site (proxy para o Backend; nunca falha) ──
app.post("/api/events", express.json({ limit: "20kb" }), async (req, res) => {
  res.status(204).end();
  try {
    await fetch(`${BACKEND_URL}/api/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie: req.headers.cookie || "" },
      body: JSON.stringify(req.body || {}),
      signal: AbortSignal.timeout(4000),
    });
  } catch (e) {
    /* ignorar */
  }
});

// Proxy /api/* → Backend NestJS
app.use(
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    pathFilter: "/api/**",
    on: {
      proxyReq: (proxyReq, req) => {
        if (req.headers.cookie) {
          proxyReq.setHeader("cookie", req.headers.cookie);
        }
        reenviarCorpo(proxyReq, req);
      },
    },
  })
);

// ──────────────────────────────────────────
//  ROTAS SSR
// ──────────────────────────────────────────

// Garante que o catálogo está carregado antes de renderizar qualquer página SSR
// (serverless-safe). Não afeta /api, /assets nem /js.
app.use(async (req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/assets") || req.path.startsWith("/js")) {
    return next();
  }
  try { await ensureCache(); } catch (e) { /* segue com a cache que houver */ }
  // Disponibiliza o limiar de portes grátis (editável no backoffice) a todas as views.
  res.locals.freeShippingThreshold = cache.freeShippingThreshold;
  res.locals.freeShippingLabel = formatKz(cache.freeShippingThreshold);
  next();
});

// Página inicial
app.get(["/", "/index.html"], async (req, res, next) => {
  try {
    seo.definirSeo(res, {
      titulo: "100 bytes | Loja de informática em Luanda: computadores, redes e acessórios",
      descricao: seo.DESCRICAO_PADRAO,
      jsonld: [seo.organizacao(), seo.siteComPesquisa(), ...seo.lojas()],
    });
    res.render("index", {
      categories: cache.categories,
      featured: cache.featured,
      onSale: cache.onSale,
      newest: cache.newest,
      tabsData: cache.tabsData,
      vitrine: cache.vitrine,
      brands: cache.brands,
      sliders: cache.sliders,
      destaques: await getDestaques(),
      // Skin (laterais clicáveis): desligado por decisão de 14/12/2026; ?skin=1 mostra-o para comparar
      skin: req.query.skin === "1" ? (await getDestaques()).novidade : null,
      categoriasDestaque: await getCategoriasDestaque(20),
      testimonials: cache.testimonials,
    });
  } catch (e) {
    next(e);
  }
});

// ── PÁGINAS DE LISTAGEM ──

// Perfil do cliente
app.get("/perfil", (req, res) => {
  if (!res.locals.currentCustomer) return res.redirect("/?openLogin=1&next=" + encodeURIComponent(req.originalUrl));
  res.render("perfil", { categories: cache.categories });
});

// Checkout
app.get("/checkout", (req, res) => {
  res.render("checkout", { categories: cache.categories });
});

// Confirmação de encomenda
app.get("/encomenda/:code", async (req, res) => {
  const order = await fetchOrderByCode(req.params.code);
  if (!order) return res.status(404).render("encomenda", { order: null, categories: cache.categories });
  res.render("encomenda", { order, categories: cache.categories });
});

// Rastreio de encomenda
app.get("/rastreio", (req, res) => {
  res.render("rastreio", { order: null, searched: false, categories: cache.categories });
});
app.get("/rastreio/:code", async (req, res) => {
  const order = await fetchOrderByCode(req.params.code);
  res.render("rastreio", { order: order || null, searched: true, code: req.params.code.toUpperCase(), categories: cache.categories });
});

// Pesquisa
app.get("/pesquisa", async (req, res, next) => {
  const q = (req.query.q || "").trim();
  const categoria = req.query.categoria || "";
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const sort = req.query.sort || "";
  const minPrice = req.query.minPrice || null;
  const maxPrice = req.query.maxPrice || null;
  const brandId = req.query.brandId || null;
  const { sortBy, sortOrder } = mapSort(sort);
  try {
    // Com texto: pesquisa inteligente (erros, sinónimos, relevância). Sem texto: listagem normal.
    // marca por nome (pesquisa) ou por id (lista de marcas)
    const marcaNome = String(req.query.marca || "").trim();
    const marca = marcaNome ? { name: marcaNome } : brandId ? (cache.brands || []).find((b) => b.id === brandId) : null;
    const paged = q
      ? await searchProducts({
          q,
          page,
          perPage: 24,
          categorySlug: categoria || undefined,
          brand: marca ? marca.name : undefined,
          sort,
          minPrice,
          maxPrice,
        }).catch(() =>
          getProductsPaged({ page, perPage: 24, search: q, categorySlug: categoria || undefined, sortBy, sortOrder, minPrice, maxPrice, brandId }),
        )
      : await getProductsPaged({
          page,
          perPage: 24,
          categorySlug: categoria || undefined,
          sortBy,
          sortOrder,
          minPrice,
          maxPrice,
          brandId,
        });
    const universo = q
      ? await searchProducts({ q, page: 1, perPage: 100 }).then((r) => r.products).catch(() => paged.products)
      : paged.products;
    seo.definirSeo(res, { titulo: q ? `Pesquisa: ${q} | 100 bytes` : "Pesquisar produtos | 100 bytes" });
    res.render("categoria", {
      category: null,
      universo,
      pageTitle: q ? `Resultados para "${q}"` : "Pesquisa",
      searchQuery: q,
      categories: cache.categories,
      products: paged.products,
      topProducts: [],
      brands: cache.brands,
      pagination: { page: paged.page, pages: paged.pages, total: paged.total, perPage: paged.perPage },
      currentFilters: { sort, minPrice, maxPrice, brandId, categoria, marca: marcaNome },
    });
  } catch (e) {
    next(e);
  }
});

// ── LISTAGENS DE MONTRA ──
// Renderiza uma listagem paginada com o mesmo template da categoria.
function montra({ pageTitle, defaultSort, filter, descricao }) {
  return async (req, res, next) => {
    try {
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const sort = req.query.sort || defaultSort;
      const minPrice = req.query.minPrice || null;
      const maxPrice = req.query.maxPrice || null;
      const brandId = req.query.brandId || null;
      const { sortBy, sortOrder } = mapSort(sort);
      // perPage maior quando há filtro em memória, para o corte não esvaziar a página
      const paged = await getProductsPaged({
        page: filter ? 1 : page,
        perPage: filter ? 120 : 24,
        sortBy,
        sortOrder,
        minPrice,
        maxPrice,
        brandId,
      });

      let products = paged.products;
      let pagination = { page: paged.page, pages: paged.pages, total: paged.total, perPage: paged.perPage };

      if (filter) {
        const todos = products.filter(filter);
        const perPage = 24;
        const pages = Math.max(1, Math.ceil(todos.length / perPage));
        const safePage = Math.min(page, pages);
        products = todos.slice((safePage - 1) * perPage, safePage * perPage);
        pagination = { page: safePage, pages, total: todos.length, perPage };
      }

      seo.definirSeo(res, {
        titulo: pageTitle + " | 100 bytes Luanda",
        descricao: descricao || pageTitle + " na 100 bytes: equipamento informático, redes e acessórios com preço em kwanzas e entrega em todo o país.",
        robots: req.query.page || req.query.sort || req.query.minPrice || req.query.maxPrice || req.query.brandId ? "noindex, follow" : res.locals.seo.robots,
      });
      res.render("categoria", {
        category: null,
        pageTitle,
        categories: cache.categories,
        products,
        topProducts: [],
        brands: cache.brands,
        pagination,
        currentFilters: { sort, minPrice, maxPrice, brandId },
      });
    } catch (e) {
      next(e);
    }
  };
}

// Promoções — produtos com preço promocional activo
app.get("/promocoes", montra({
  pageTitle: "Promoções",
  defaultSort: "price_asc",
  filter: (p) => p.salePriceValue != null && p.salePriceValue > 0,
}));

// Novidades — artigos adicionados nos últimos 7 dias (critério acordado com o cliente)
app.get("/novidades", montra({
  pageTitle: "Novidades",
  descricao: "Os artigos que acabaram de chegar à 100 bytes, em Luanda: computadores, redes, periféricos e acessórios com stock e preço em kwanzas.",
  defaultSort: "newest",
  filter: (p) => p.createdAt && (Date.now() - new Date(p.createdAt).getTime()) < NOVIDADE_MS,
}));

// Mais vendidos — ranking por volume de vendas (agregação em order_items no backend).
// Sem histórico de vendas ainda, recai nos artigos mais recentes para não ficar vazio.
app.get("/mais-vendidos", async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    let products = await getBestSellers(72);

    if (products.length === 0) {
      const paged = await getProductsPaged({ page: 1, perPage: 72, sortBy: "createdAt", sortOrder: "desc" });
      products = paged.products;
    }

    const perPage = 24;
    const total = products.length;
    const pages = Math.max(1, Math.ceil(total / perPage));
    const safePage = Math.min(page, pages);
    const pageProducts = products.slice((safePage - 1) * perPage, safePage * perPage);

    seo.definirSeo(res, {
      titulo: "Mais vendidos | 100 bytes Luanda",
      descricao: "Os produtos mais vendidos na 100 bytes, loja de informática em Luanda, com preço em kwanzas e entrega em todo o país.",
    });
    res.render("categoria", {
      category: null,
      pageTitle: "Mais vendidos",
      categories: cache.categories,
      products: pageProducts,
      topProducts: [],
      brands: cache.brands,
      pagination: { page: safePage, pages, total, perPage },
      currentFilters: { sort: "", minPrice: null, maxPrice: null, brandId: null },
    });
  } catch (e) {
    next(e);
  }
});

// URLs antigos → novos (301, preserva links já partilhados)
app.get("/ofertas", (req, res) => {
  const q = new URLSearchParams(req.query || {}).toString();
  res.redirect(301, `/promocoes${q ? `?${q}` : ""}`);
});
app.get("/tendencias", (req, res) => {
  const q = new URLSearchParams(req.query || {}).toString();
  res.redirect(301, `/mais-vendidos${q ? `?${q}` : ""}`);
});

// ── Feed de produtos do Google Merchant Center (gerado no Backend) ──
app.get("/feed/google.xml", async (req, res) => {
  try {
    const r = await fetch(`${BACKEND_URL}/api/feed/google.xml`, { signal: AbortSignal.timeout(30000) });
    if (!r.ok) return res.status(502).type("text/plain").send("Feed temporariamente indisponível");
    res.set("Cache-Control", "public, max-age=1800").type("application/xml").send(await r.text());
  } catch (e) {
    res.status(502).type("text/plain").send("Feed temporariamente indisponível");
  }
});

// ── SEO: robots.txt e sitemap.xml ──
seo.registarRotas(app, { obterCache: () => cache, getProductsPaged, paginas });

// ── PÁGINAS INSTITUCIONAIS (coluna "Empresa" do footer) ──
// Registadas antes das rotas dinâmicas de produto/categoria. Se o slug não
// corresponder a uma página institucional, passa para as rotas seguintes.
app.get("/:slug([a-z0-9][a-z0-9-]*)", (req, res, next) => {
  const pagina = paginas[req.params.slug];
  if (!pagina) return next();
  seo.definirSeo(res, {
    titulo: pagina.titulo + " | 100 bytes",
    descricao: pagina.metaDescription || pagina.subtitulo || seo.DESCRICAO_PADRAO,
    jsonld: [seo.caminho([{ nome: "Início", url: "/" }, { nome: pagina.titulo, url: "/" + req.params.slug }])],
  });
  res.render("pagina-info", {
    titulo: pagina.titulo,
    subtitulo: pagina.subtitulo,
    metaDescription: pagina.metaDescription,
    conteudo: pagina.conteudo,
    categories: cache.categories,
  });
});

// ── PRODUTOS ──

// Produto — novo URL: /:catSlug/:prodSlug--id
app.get("/:catSlug/:slugId([a-z0-9][a-z0-9-]*--[a-zA-Z0-9]+)", async (req, res, next) => {
  try {
    const parts = req.params.slugId.split("--");
    const id = parts[parts.length - 1];
    const product = await getProductById(id);
    // Produto que já não existe (ex.: apagado): levar à pesquisa com as palavras do nome
    if (!product) {
      const termos = parts.slice(0, -1).join("-").split("-").filter((w) => w.length > 1).slice(0, 4).join(" ");
      return res.redirect(302, termos ? "/pesquisa?q=" + encodeURIComponent(termos) : "/");
    }
    const [semelhantes, complementos] = await Promise.all([getSemelhantes(product.id), getComplementos(product.id)]);
    // Semelhantes da camada Python; sem cálculo ainda, usa a mesma categoria
    const related = semelhantes.similar.length ? semelhantes.similar : await getRelated(product.categoryId, product.id, 10);
    const alternativas = semelhantes.substitute;
    const urlProduto = "/" + (product.categorySlug || "produto") + "/" + product.urlKey;
    const precoTxt = product.salePrice || product.basePrice;
    seo.definirSeo(res, {
      url: seo.SITE + urlProduto,
      titulo: product.name + " | 100 bytes Luanda",
      descricao: product.description
        ? seo.limitar(product.description, 150)
        : seo.limitar(`Compre ${product.name}${product.brand ? " (" + product.brand + ")" : ""} na 100 bytes, em Luanda, por ${precoTxt}. Entrega em todo o país e assistência técnica própria.`, 160),
      imagem: product.image || undefined,
      tipo: "product",
      jsonld: [
        seo.produto(product, urlProduto),
        seo.caminho([{ nome: "Início", url: "/" }].concat(product.categorySlug ? [{ nome: product.category, url: "/" + product.categorySlug }] : []).concat([{ nome: product.name, url: urlProduto }])),
      ],
    });
    res.render("produto", { product, related, alternativas, complementos, categories: cache.categories, freeShippingThreshold: cache.freeShippingThreshold });
  } catch (e) {
    next(e);
  }
});

// Produto — URL legado: /:slugId (redireciona para novo formato)
app.get("/:slugId([a-z0-9][a-z0-9-]*--[a-zA-Z0-9]+)", async (req, res, next) => {
  try {
    const parts = req.params.slugId.split("--");
    const id = parts[parts.length - 1];
    const product = await getProductById(id);
    if (!product) return next();
    const catSlug = product.categorySlug || "produto";
    return res.redirect(301, `/${catSlug}/${req.params.slugId}`);
  } catch (e) {
    next(e);
  }
});

// Categoria — /:slug
app.get("/categoria/:slug([a-z0-9][a-z0-9-]*)", async (req, res) => {
  const query = new URLSearchParams(req.query || {}).toString();
  const target = `/${req.params.slug}${query ? `?${query}` : ""}`;
  return res.redirect(301, target);
});

app.get("/:slug([a-z0-9][a-z0-9-]*)", async (req, res, next) => {
  try {
    const slug = req.params.slug;
    // Verificar se é uma categoria conhecida (lookup síncrono no cache)
    const category = await getCategoryBySlug(slug, cache.allCategories);
    if (!category) {
      // Endereço de uma categoria antiga (famílias do Winmax) → categoria nova (301, mantém o Google)
      const destino = (cache.redirects || {})[slug];
      if (destino !== undefined) {
        const q = new URLSearchParams(req.query || {}).toString();
        return res.redirect(301, "/" + destino + (q ? "?" + q : ""));
      }
      return next(); // não é categoria → 404
    }

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const sort = req.query.sort || "";
    const minPrice = req.query.minPrice || null;
    const maxPrice = req.query.maxPrice || null;
    const brandId = req.query.brandId || null;
    const { sortBy, sortOrder } = mapSort(sort);

    // A categoria e todas as que estão abaixo dela (a árvore tem até 3 níveis)
    const ativas = (cache.allCategories || []).filter((c) => c.active);
    // atalhos das subcategorias: contar também os produtos dos níveis abaixo
    const totalDe = (id) =>
      ativas.filter((c) => c.parentId === id).reduce((s, f) => s + totalDe(f.id), ((ativas.find((c) => c.id === id) || {})._count || {}).products || 0);
    category.children = (category.children || []).map((c) => Object.assign({}, c, { _count: { products: totalDe(c.id) } }));
    const categoryIds = [category.id];
    for (let i = 0; i < categoryIds.length; i++) {
      ativas.filter((c) => c.parentId === categoryIds[i]).forEach((c) => categoryIds.push(c.id));
    }
    let paged;
    let topProducts;
    // Para as facetas (marcas, preços): todos os produtos da categoria, sem filtros
    const universoP = Promise.all(categoryIds.map((categoryId) => getProductsPaged({ page: 1, perPage: 200, categoryId }).catch(() => ({ products: [] }))))
      .then((grupos) => { const m = new Map(); grupos.forEach((g) => (g.products || []).forEach((p) => m.set(p.id, p))); return Array.from(m.values()); });

    if (categoryIds.length === 1) {
      const result = await Promise.all([
        getProductsPaged({ page, perPage: 24, categoryId: category.id, sortBy, sortOrder, minPrice, maxPrice, brandId }),
        getProductsPaged({ page: 1, perPage: 5, categoryId: category.id, sortBy: "createdAt", sortOrder: "desc" }),
      ]);
      paged = result[0];
      topProducts = result[1];
    } else {
      const perCategoryFetch = await Promise.all(
        categoryIds.map((categoryId) =>
          getProductsPaged({
            page: 1,
            perPage: 120,
            categoryId,
            sortBy,
            sortOrder,
            minPrice,
            maxPrice,
            brandId,
          })
        )
      );

      const byId = new Map();
      perCategoryFetch.forEach((group) => {
        (group.products || []).forEach((product) => {
          if (!byId.has(product.id)) byId.set(product.id, product);
        });
      });

      let mergedProducts = Array.from(byId.values());
      if (sortBy === "salePrice") {
        mergedProducts = mergedProducts.sort((a, b) => {
          const av = (a.salePriceValue || a.basePriceValue || 0);
          const bv = (b.salePriceValue || b.basePriceValue || 0);
          return sortOrder === "desc" ? (bv - av) : (av - bv);
        });
      } else if (sortBy === "createdAt") {
        mergedProducts = mergedProducts.sort((a, b) => {
          const av = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bv = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return sortOrder === "desc" ? (bv - av) : (av - bv);
        });
      }

      const total = mergedProducts.length;
      const perPage = 24;
      const pages = Math.max(1, Math.ceil(total / perPage));
      const safePage = Math.min(page, pages);
      const start = (safePage - 1) * perPage;
      const pageProducts = mergedProducts.slice(start, start + perPage);
      const newestProducts = [...mergedProducts]
        .sort((a, b) => {
          const av = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bv = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return bv - av;
        })
        .slice(0, 5);

      paged = {
        products: pageProducts,
        total,
        page: safePage,
        pages,
        perPage,
      };

      topProducts = {
        products: newestProducts,
      };
    }

    const universoCat = await universoP;
    const filtrada = !!(req.query.sort || req.query.minPrice || req.query.maxPrice || req.query.brandId);
    const marcasCat = Array.from(new Set(universoCat.map((p) => p.brand && p.brand.name).filter(Boolean))).slice(0, 4);
    const nCat = paged.total || universoCat.length;
    seo.definirSeo(res, {
      url: seo.SITE + "/" + category.slug + (page > 1 && !filtrada ? "?page=" + page : ""),
      titulo: category.name + " em Luanda | 100 bytes",
      descricao: seo.limitar(
        `${nCat} ${nCat === 1 ? "produto" : "produtos"} de ${category.name}${marcasCat.length ? " (" + marcasCat.join(", ") + ")" : ""} com preço em kwanzas, entrega em todo o país e lojas em Luanda.`,
        160,
      ),
      imagem: (universoCat.find((p) => p.image) || {}).image,
      robots: filtrada ? "noindex, follow" : res.locals.seo.robots,
      jsonld: [
        seo.caminho([{ nome: "Início", url: "/" }].concat(category.parent ? [{ nome: category.parent.name, url: "/" + category.parent.slug }] : []).concat([{ nome: category.name, url: "/" + category.slug }])),
        seo.listaProdutos(paged.products || []),
      ],
    });
    res.render("categoria", {
      category,
      universo: universoCat,
      categories: cache.categories,
      products: paged.products,
      topProducts: topProducts.products,
      brands: cache.brands,
      pagination: { page: paged.page, pages: paged.pages, total: paged.total, perPage: paged.perPage },
      currentFilters: { sort, minPrice, maxPrice, brandId },
    });
  } catch (e) {
    console.error(`[categoria] Erro ao carregar ${req.params.slug}:`, e.message);
    const fallbackCategory = (cache.allCategories || []).find((c) => c.slug === req.params.slug) || null;
    const sort = req.query.sort || "";
    const minPrice = req.query.minPrice || null;
    const maxPrice = req.query.maxPrice || null;
    const brandId = req.query.brandId || null;

    return res.status(502).render("categoria", {
      category: fallbackCategory,
      pageTitle: fallbackCategory ? fallbackCategory.name : "Categoria",
      categories: cache.categories,
      products: [],
      topProducts: [],
      brands: cache.brands,
      pagination: { page: 1, pages: 1, total: 0, perPage: 24 },
      currentFilters: { sort, minPrice, maxPrice, brandId },
    });
  }
});

// ──────────────────────────────────────────
//  HELPER
// ──────────────────────────────────────────

function mapSort(sort) {
  switch (sort) {
    case "price_asc":  return { sortBy: "salePrice", sortOrder: "asc" };
    case "price_desc": return { sortBy: "salePrice", sortOrder: "desc" };
    case "newest":     return { sortBy: "createdAt", sortOrder: "desc" };
    default:           return { sortBy: null, sortOrder: "asc" };
  }
}

// Ficheiros estaticos (CSS, JS, imagens, etc.)
app.use(
  express.static(PUBLIC_DIR, {
    extensions: ["html"],
    index: false,
  })
);

app.use((err, req, res, next) => {
  console.error("[frontend] Erro nao tratado:", err.message);
  reportError({ message: err.message, stack: err.stack, url: req.originalUrl, meta: { method: req.method } });
  if (res.headersSent) return next(err);
  return res.status(502).send("Servico temporariamente indisponivel. Tenta novamente em instantes.");
});

// Erros fatais ao nível do processo
process.on("unhandledRejection", (reason) => {
  reportError({ level: "fatal", message: reason && reason.message ? reason.message : String(reason), stack: reason && reason.stack, meta: { kind: "unhandledRejection" } });
});
process.on("uncaughtException", (err) => {
  reportError({ level: "fatal", message: err.message, stack: err.stack, meta: { kind: "uncaughtException" } });
});

// Fallback 404
app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC_DIR, "404.html"), (err) => {
    if (err) res.status(404).send("404 - Pagina nao encontrada");
  });
});

app.listen(PORT, () => {
  console.log(`[100bytes frontend] http://localhost:${PORT}`);
});

