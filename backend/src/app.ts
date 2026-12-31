import express, { type ErrorRequestHandler } from 'express';
import { db } from './db/pool.js';
import { rotasAdmin } from './routes/admin.js';
import { rotasCarrinho } from './routes/carrinho.js';
import { rotasProdutos } from './routes/produtos.js';
import cors from 'cors';

export const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));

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
app.use('/api/carrinho', rotasCarrinho);
app.use('/api/admin', rotasAdmin);

const erros: ErrorRequestHandler = (e, _req, res, _next) => {
  if (e.status >= 400 && e.status < 500) return void res.status(e.status).json({ erro: 'Requisição inválida' });
  console.error(e);
  res.status(500).json({ erro: 'Erro interno' });
};
app.use(erros);

const origensPermitidas = [
  'http://localhost:5173',
  process.env.FRONTEND_URL,
].filter((origem): origem is string => Boolean(origem));

app.use(cors({
  origin: (origem, callback) => {
    if (!origem || origensPermitidas.includes(origem)) {
      return callback(null, true);
    }

    callback(null, false);
  },
}));