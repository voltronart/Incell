
import { useEffect, useState } from 'react';
import { LinkCarrinho } from './BotaoCarrinho';

const secoes = [
  { id: 'destaques', nome: 'Destaques' },
  { id: 'categorias', nome: 'Categorias' },
  { id: 'vantagens', nome: 'Vantagens' },
  { id: 'novidades', nome: 'Novidades' },
];

export default function Nav() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolagem, setRolagem] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState('');

  useEffect(() => {
    const area = document.getElementById('site');

    if (!area) return;

    function atualizarCabecalho() {
      setRolagem(area!.scrollTop > 8);

      const marco = area!.getBoundingClientRect().top + 110;
      let atual = '';

      for (const secao of secoes) {
        const elemento = document.getElementById(secao.id);

        if (!elemento) continue;

        if (elemento.getBoundingClientRect().top <= marco) {
          atual = secao.id;
        }
      }

      setSecaoAtiva(atual);
    }

    atualizarCabecalho();

    area.addEventListener('scroll', atualizarCabecalho, {
      passive: true,
    });

    return () => {
      area.removeEventListener('scroll', atualizarCabecalho);
    };
  }, []);

  useEffect(() => {
    if (!menuAberto) return;

    const area = document.getElementById('site');

    if (!area) return;

    const rolagemAnterior = area.style.overflow;
    area.style.overflow = 'hidden';

    function fecharComEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuAberto(false);
      }
    }

    window.addEventListener('keydown', fecharComEscape);

    return () => {
      area.style.overflow = rolagemAnterior;
      window.removeEventListener('keydown', fecharComEscape);
    };
  }, [menuAberto]);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header
      id="topo"
      className="cabecalho-incell"
      data-rolagem={rolagem}
    >
      <a
        href="#topo"
        className="cabecalho-incell__marca"
        onClick={fecharMenu}
        aria-label="Incell - Página inicial"
      >
        Incell<span>.</span>
      </a>

      <nav
        className="cabecalho-incell__navegacao"
        aria-label="Navegação principal"
      >
        {secoes.map((secao) => (
          <a
            key={secao.id}
            href={`#${secao.id}`}
            className="cabecalho-incell__link"
            data-ativo={secaoAtiva === secao.id}
          >
            {secao.nome}
          </a>
        ))}
      </nav>

      <div className="cabecalho-incell__acoes">
        <div className="cabecalho-incell__carrinho">
          <LinkCarrinho />
        </div>

        <button
          type="button"
          className="cabecalho-incell__botao-menu"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
          onClick={() => setMenuAberto((estado) => !estado)}
        >
          {menuAberto ? '×' : '☰'}
        </button>
      </div>

      {menuAberto && (
        <div
          id="menu-mobile"
          className="menu-mobile-incell"
        >
          <nav aria-label="Navegação para dispositivos móveis">
            {secoes.map((secao) => (
              <a
                key={secao.id}
                href={`#${secao.id}`}
                className="menu-mobile-incell__link"
                onClick={fecharMenu}
              >
                {secao.nome}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
