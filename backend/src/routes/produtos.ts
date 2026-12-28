import { Router } from 'express';
import { z } from 'zod';
import * as produtos from '../repositories/produtos.js';

const filtro = z.object({ categoria: z.enum(['celular', 'acessorio']).optional() });
const parametros = z.object({ id: z.coerce.number().int().positive().max(2147483647) });

export const rotasProdutos = Router();

rotasProdutos.get('/', async (req, res, next) => {
  const q = filtro.safeParse(req.query);
  if (!q.success) return void res.status(400).json({ erro: 'Categoria inválida' });
  try {
    res.json(await produtos.listar(q.data.categoria));
  } catch (e) {
    next(e);
  }
});

rotasProdutos.get('/:id', async (req, res, next) => {
  const p = parametros.safeParse(req.params);
  if (!p.success) return void res.status(400).json({ erro: 'ID inválido' });
  try {
    const produto = await produtos.buscar(p.data.id);
    if (!produto) return void res.status(404).json({ erro: 'Produto não encontrado' });
    res.json(produto);
  } catch (e) {
    next(e);
  }
});
