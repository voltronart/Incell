import { Adicionar } from './BotaoCarrinho';
import { Link } from 'react-router-dom';
import { preco, type Produto } from '../services/api';

export default function ProductCard({ produto }: { produto: Produto }) {
  return (
    <article className="card">
      <div className="foto" />
      <h3>{produto.nome}</h3>
      <p>{preco(produto.preco_centavos)}</p>
      <Adicionar produto={produto} />
      <Link to={`/produto/${produto.id}`} aria-label={`Ver detalhes de ${produto.nome}`}>Ver detalhes</Link>
    </article>
  );
}
