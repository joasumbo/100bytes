require('dotenv').config();
const { Client } = require('pg');
(async () => {
  const c = new Client({ connectionString: process.env.DATABASE_URL });
  await c.connect();
  const t = await c.query(`SELECT to_regclass('public.orders') AS orders, to_regclass('public.order_items') AS items`);
  console.log('tabela orders:', t.rows[0].orders, '| order_items:', t.rows[0].items);
  if (t.rows[0].orders) {
    const cnt = await c.query('SELECT count(*)::int AS n FROM orders');
    console.log('total encomendas na BD:', cnt.rows[0].n);
    const rows = await c.query('SELECT code, status, "customerName", "createdAt" FROM orders ORDER BY "createdAt" DESC LIMIT 5');
    rows.rows.forEach(r => console.log('  -', r.code, '|', r.status, '|', r.customerName, '|', r.createdAt));
  }
  await c.end();
})().catch(e => { console.error('ERRO:', e.message); process.exit(1); });
