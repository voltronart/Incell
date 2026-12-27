import express from 'express';
import pg from 'pg';

const db = new pg.Pool({ connectionTimeoutMillis: 3000 }); // lê as variáveis PG*
db.on('error', (e) => console.error(e.message));

export const app = express();

app.get('/api/health', async (_req, res) => {
  try {
    await db.query('select 1');
    res.json({ api: 'ok', banco: 'ok' });
  } catch {
    res.status(503).json({ api: 'ok', banco: 'indisponível' });
  }
});
