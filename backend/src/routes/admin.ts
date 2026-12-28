import { createHash, randomBytes } from 'node:crypto';
import { Router, type Request, type RequestHandler } from 'express';
import { z } from 'zod';
import { conferir, gerarHash } from '../auth/senha.js';
import { db } from '../db/pool.js';

const rota = (fn: RequestHandler): RequestHandler => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
const sha = (t: string) => createHash('sha256').update(t).digest('hex');
const token = (req: Request) => /(?:^|;\s*)sessao=([a-f0-9]{64})/.exec(req.headers.cookie ?? '')?.[1];
const cookie = {
  httpOnly: true, sameSite: 'strict' as const, path: '/api/admin',
  secure: process.env.NODE_ENV === 'production',
};

const exigirAdmin = rota(async (req, res, next) => {
  const t = token(req);
  const r = t && await db.query('SELECT 1 FROM sessoes WHERE token_hash = $1 AND expira_em > now()', [sha(t)]);
  if (!r || !r.rowCount) return void res.status(401).json({ erro: 'Faça login' });
  next();
});

// 5 tentativas por e-mail a cada 15 minutos (em memória: zera se o backend reiniciar)
const tentativas = new Map<string, { n: number; ate: number }>();
const hashFalso = await gerarHash(randomBytes(16).toString('hex'));

const login = z.object({ email: z.string().trim().toLowerCase().max(200), senha: z.string().min(1).max(200) });
const produto = z.object({
  nome: z.string().trim().min(1).max(120),
  marca: z.string().trim().min(1).max(60),
  categoria: z.enum(['celular', 'acessorio']),
  descricao: z.string().trim().max(2000),
  preco_centavos: z.number().int().min(0).max(100_000_000),
  estoque: z.number().int().min(0).max(100_000),
}).strict();
const id = z.coerce.number().int().positive().max(2147483647);

export const rotasAdmin = Router();

rotasAdmin.post('/login', rota(async (req, res) => {
  const c = login.safeParse(req.body);
  if (!c.success) return void res.status(400).json({ erro: 'Dados inválidos' });
  const { email, senha } = c.data;
  let t = tentativas.get(email);
  if (!t || t.ate < Date.now()) tentativas.set(email, (t = { n: 0, ate: Date.now() + 15 * 60_000 }));
  if (++t.n > 5) return void res.status(429).json({ erro: 'Muitas tentativas. Aguarde 15 minutos.' });

  const admin = (await db.query('SELECT * FROM admins WHERE email = $1', [email])).rows[0];
  const certa = await conferir(senha, admin?.senha_hash ?? hashFalso);
  if (!admin || !certa) return void res.status(401).json({ erro: 'E-mail ou senha incorretos' });

  tentativas.delete(email);
  const novo = randomBytes(32).toString('hex');
  await db.query("INSERT INTO sessoes VALUES ($1, $2, now() + interval '8 hours')", [sha(novo), admin.id]);
  res.cookie('sessao', novo, { ...cookie, maxAge: 8 * 3600_000 }).status(204).end();
}));

rotasAdmin.use(exigirAdmin); // tudo abaixo exige login

rotasAdmin.post('/sair', rota(async (req, res) => {
  await db.query('DELETE FROM sessoes WHERE token_hash = $1', [sha(token(req)!)]);
  res.clearCookie('sessao', cookie).status(204).end();
}));

rotasAdmin.get('/produtos', rota(async (_req, res) => {
  res.json((await db.query('SELECT * FROM produtos ORDER BY id')).rows);
}));

// Sem id cria; com id edita
const salvar = rota(async (req, res) => {
  const c = produto.safeParse(req.body);
  const alvo = req.params.id === undefined ? null : id.safeParse(req.params.id);
  if (!c.success || (alvo && !alvo.success)) return void res.status(400).json({ erro: 'Produto inválido' });
  const p = c.data;
  const valores: unknown[] = [p.nome, p.marca, p.categoria, p.descricao, p.preco_centavos, p.estoque];
  const r = alvo
    ? await db.query('UPDATE produtos SET nome=$1, marca=$2, categoria=$3, descricao=$4, preco_centavos=$5, estoque=$6 WHERE id=$7 RETURNING *', [...valores, alvo.data])
    : await db.query('INSERT INTO produtos (nome, marca, categoria, descricao, preco_centavos, estoque) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *', valores);
  if (!r.rowCount) return void res.status(404).json({ erro: 'Produto não encontrado' });
  res.status(alvo ? 200 : 201).json(r.rows[0]);
});
rotasAdmin.post('/produtos', salvar);
rotasAdmin.put('/produtos/:id', salvar);

rotasAdmin.delete('/produtos/:id', rota(async (req, res) => {
  const alvo = id.safeParse(req.params.id);
  if (!alvo.success) return void res.status(400).json({ erro: 'ID inválido' });
  await db.query('DELETE FROM produtos WHERE id = $1', [alvo.data]);
  res.status(204).end();
}));
