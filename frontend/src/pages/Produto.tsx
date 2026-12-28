import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Adicionar, LinkCarrinho } from '../components/BotaoCarrinho';
import { preco, useApi, type Produto as Item } from '../services/api';

export default function Produto() {
  const { id = '' } = useParams();
  const { dados, erro, recarregar } = useApi<Item>(`/api/produtos/${encodeURIComponent(id)}`);

  useEffect(() => { document.getElementById('site')?.scrollTo({ top: 0, behavior: 'instant' }); }, [id]);

  return (
    <main>
      <nav><Link className="logo" to="/">Incell</Link><Link to="/">Voltar à loja</Link><LinkCarrinho /></nav>
      <section>
        {erro === 404 || erro === 400 ? (
          <p role="alert">Produto não encontrado.</p>
        ) : erro !== undefined ? (
          <p role="alert">Não foi possível carregar o produto. <button className="acao" onClick={recarregar}>Tentar de novo</button></p>
        ) : !dados ? (
          <p role="status">Carregando produto...</p>
        ) : (
          <div className="detalhe">
            <div className="aparelho" aria-hidden="true" />
            <div>
              <small>{dados.marca}</small>
              <h1>{dados.nome}</h1>
              <h2>{preco(dados.preco_centavos)}</h2>
              <p>{dados.descricao || 'Sem descrição por enquanto.'}</p>
              <Adicionar produto={dados} />
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
