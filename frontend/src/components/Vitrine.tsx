import { useState } from 'react';
import { useApi, type Produto } from '../services/api';
import ProductCard from './ProductCard';

const filtros = [['', 'Todos'], ['celular', 'Celulares'], ['acessorio', 'Acessórios']] as const;

export default function Vitrine() {
  const [categoria, setCategoria] = useState('');
  const { dados, erro, recarregar } = useApi<Produto[]>(`/api/produtos${categoria && `?categoria=${categoria}`}`);

  return (
    <section id="destaques">
      <h2>Destaques</h2>
      <div className="filtros">
        {filtros.map(([valor, rotulo]) => (
          <button key={valor} aria-pressed={categoria === valor} onClick={() => setCategoria(valor)}>{rotulo}</button>
        ))}
      </div>
      {erro !== undefined ? (
        <p role="alert">Não foi possível carregar os produtos. <button className="acao" onClick={recarregar}>Tentar de novo</button></p>
      ) : !dados ? (
        <p role="status">Carregando produtos...</p>
      ) : dados.length === 0 ? (
        <p role="status">Nenhum produto nesta categoria.</p>
      ) : (
        <div className="grade">{dados.map((p) => <ProductCard key={p.id} produto={p} />)}</div>
      )}
    </section>
  );
}
