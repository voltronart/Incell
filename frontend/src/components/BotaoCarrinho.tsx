import { Link } from 'react-router-dom';
import { useCarrinho } from '../context/carrinho';
import type { Produto } from '../services/api';

export function Adicionar({ produto }: { produto: Produto }) {
  const { itens, adicionar } = useCarrinho();
  const qtd = itens.find((i) => i.id === produto.id)?.quantidade ?? 0;
  const limite = qtd >= Math.min(produto.estoque, 99);

  return (
    <button className="acao" disabled={limite} onClick={() => adicionar(produto.id, produto.estoque)}>
      {produto.estoque === 0 ? 'Esgotado' : limite ? 'Limite atingido' : qtd ? `Adicionar mais (${qtd})` : 'Adicionar ao carrinho'}
    </button>
  );
}

export function LinkCarrinho() {
  const total = useCarrinho().itens.reduce((t, i) => t + i.quantidade, 0);
  return <Link to="/carrinho">Carrinho ({total})</Link>;
}
