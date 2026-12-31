import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP } from '../config';
import { useCarrinho } from '../context/carrinho';
import { preco } from '../services/api';
import { urlApi } from '../services/configuracao';
type Linha = { id: number; nome: string; preco_centavos: number; estoque: number; quantidade: number; subtotal_centavos: number };
type Resumo = { itens: Linha[]; total_centavos: number };

function linkWhatsApp({ itens, total_centavos }: Resumo) {
  const linhas = itens.filter((l) => l.quantidade > 0).map((l) => `${l.quantidade}x ${l.nome}: ${preco(l.subtotal_centavos)}`);
  const texto = ['Olá! Quero fechar este pedido na Incell:', ...linhas, `Total: ${preco(total_centavos)}`].join('\n');
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export default function Carrinho() {
  const { itens, definir } = useCarrinho();
  const [resumo, setResumo] = useState<Resumo & { pedido: string }>();
  const [falha, setFalha] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const pedido = JSON.stringify({ itens });

  useEffect(() => { document.getElementById('site')?.scrollTo({ top: 0, behavior: 'instant' }); }, []);

  useEffect(() => {
    const controle = new AbortController();
    setFalha(false);
    fetch(urlApi('/api/carrinho'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: pedido, signal: controle.signal })
      .then(async (r) => {
        if (!r.ok) throw new Error();
        setResumo({ ...((await r.json()) as Resumo), pedido });
      })
      .catch(() => { if (!controle.signal.aborted) setFalha(true); });
    return () => controle.abort();
  }, [pedido, tentativa]);

  // Remove do carrinho o que não existe mais no banco
  useEffect(() => {
    if (resumo?.pedido !== pedido) return;
    itens.filter((i) => !resumo.itens.some((l) => l.id === i.id)).forEach((i) => definir(i.id, 0));
  }, [resumo]);

  return (
    <main>
      <nav><Link className="logo" to="/">Incell</Link><Link to="/">Voltar à loja</Link></nav>
      <section>
        <h1>Seu carrinho</h1>
        {itens.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : falha ? (
          <p role="alert">Não foi possível calcular o carrinho. <button className="acao" onClick={() => setTentativa(tentativa + 1)}>Tentar de novo</button></p>
        ) : resumo?.pedido !== pedido ? (
          <p role="status">Calculando...</p>
        ) : (
          <>
            <ul className="linhas">
              {resumo.itens.map((l) => (
                <li key={l.id}>
                  <strong>{l.nome}</strong>
                  <span>{preco(l.preco_centavos)}</span>
                  <span className="qtd">
                    <button aria-label={`Diminuir ${l.nome}`} disabled={l.quantidade <= 1} onClick={() => definir(l.id, l.quantidade - 1)}>−</button>
                    {l.quantidade}
                    <button aria-label={`Aumentar ${l.nome}`} disabled={l.quantidade >= Math.min(l.estoque, 99)} onClick={() => definir(l.id, l.quantidade + 1)}>+</button>
                  </span>
                  <span>{l.estoque === 0 ? 'Esgotado' : preco(l.subtotal_centavos)}</span>
                  <button className="remover" onClick={() => definir(l.id, 0)}>Remover</button>
                </li>
              ))}
            </ul>
            <h2>Total: {preco(resumo.total_centavos)}</h2>
            {resumo.total_centavos === 0 ? null : WHATSAPP ? (
              <>
                <a className="acao" href={linkWhatsApp(resumo)} target="_blank" rel="noopener noreferrer">Finalizar pelo WhatsApp</a>
                <p><small>Preço e disponibilidade são confirmados pela loja no atendimento.</small></p>
              </>
            ) : (
              <p role="alert">WhatsApp da loja ainda não configurado.</p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
