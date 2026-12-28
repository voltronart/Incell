import express, { type ErrorRequestHandler } from 'express';
import { db } from './db/pool.js';
import { rotasProdutos } from './routes/produtos.js';

export const app = express();

app.get('/api/health', async (_req, res) => {
  try {
    await db.query('select 1');
    res.json({ api: 'ok', banco: 'ok' });
  } catch (e) {
    console.error(e);
    res.status(503).json({ api: 'ok', banco: 'indisponível' });
  }
});

app.use('/api/produtos', rotasProdutos);

const erros: ErrorRequestHandler = (e, _req, res, _next) => {
  console.error(e);
  res.status(500).json({ erro: 'Erro interno' });
};
app.use(erros);
