import { Link, useParams } from 'react-router-dom';
import { LinkCarrinho } from '../components/BotaoCarrinho';
import ProductCard from '../components/ProductCard';
import { whatsAppLink } from '../data/loja';
import { marcas } from '../data/marcas';
import { useApi, type Produto } from '../services/api';

export default function Marca() {
  const { slug = '' } = useParams();
  const marca = marcas.find((m) => m.toLowerCase() === slug.toLowerCase());
  const { dados, erro, recarregar } = useApi<Produto[]>('/api/produtos');
  const lista = dados?.filter((p) => p.marca.toLowerCase() === marca?.toLowerCase());

  return (
    <main>
      <nav><Link className="logo" to="/">Incell</Link><Link to="/">Voltar à loja</Link><LinkCarrinho /></nav>
      <section>
        <h1>{marca ?? 'Marca não encontrada'}</h1>
        <div className="filtros">
          {marcas.map((m) => <Link key={m} to={`/marca/${m.toLowerCase()}`} aria-current={m === marca ? 'page' : undefined}>{m}</Link>)}
        </div>
        {!marca ? (
          <p>Escolha uma das marcas acima.</p>
        ) : erro !== undefined ? (
          <p role="alert">Não foi possível carregar os produtos. <button className="acao" onClick={recarregar}>Tentar de novo</button></p>
        ) : !lista ? (
          <p role="status">Carregando produtos...</p>
        ) : lista.length === 0 ? (
          <>
            <p>Nenhum produto {marca} cadastrado no site no momento.</p>
            <a className="acao" href={whatsAppLink(`Olá! Procuro um produto ${marca}.`)} target="_blank" rel="noopener noreferrer">Perguntar no WhatsApp</a>
          </>
        ) : (
          <div className="grade">{lista.map((p) => <ProductCard key={p.id} produto={p} />)}</div>
        )}
      </section>
    </main>
  );
}
