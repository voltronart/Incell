import { Router } from 'express';
import { z } from 'zod';
import { buscarVarios } from '../repositories/produtos.js';

const corpo = z.object({
  itens: z.array(z.object({
    id: z.number().int().positive().max(2147483647),
    quantidade: z.number().int().min(1).max(99),
  })).max(50).refine((l) => new Set(l.map((i) => i.id)).size === l.length),
});

export const rotasCarrinho = Router();

// O navegador envia só id e quantidade; preço e estoque vêm do banco
rotasCarrinho.post('/', async (req, res, next) => {
  const c = corpo.safeParse(req.body);
  if (!c.success) return void res.status(400).json({ erro: 'Carrinho inválido' });
  try {
    const produtos = await buscarVarios(c.data.itens.map((i) => i.id));
    const itens = c.data.itens.flatMap(({ id, quantidade }) => {
      const p = produtos.find((x) => x.id === id);
      if (!p) return [];
      const qtd = Math.min(quantidade, p.estoque);
      return [{ id, nome: p.nome, preco_centavos: p.preco_centavos, estoque: p.estoque, quantidade: qtd, subtotal_centavos: qtd * p.preco_centavos }];
    });
    res.json({ itens, total_centavos: itens.reduce((t, i) => t + i.subtotal_centavos, 0) });
  } catch (e) {
    next(e);
  }
});
