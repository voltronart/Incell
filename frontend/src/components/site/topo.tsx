/// <reference types="vite/client" />
import gsap from 'gsap';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LinkCarrinho } from '../BotaoCarrinho';

// Foto opcional: src/assets/fundo.jpeg (ou .jpg, .png, .webp)
const [foto] = Object.values(import.meta.glob<string>('../../assets/fundo.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }));

const links = [['#inicio', 'Início'], ['#vitrine', 'Smartphones'], ['#oficina', 'Assistência'], ['#contato', 'Contato']];

export function Topo({ vivo }: { vivo: boolean }) {
  const raiz = useRef<HTMLElement>(null);
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const ver = () => setRolou(scrollY > 40);
    ver();
    addEventListener('scroll', ver, { passive: true });
    return () => removeEventListener('scroll', ver);
  }, []);

  useLayoutEffect(() => {
    if (!vivo || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.topo-nav, .texto-hero > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', clearProps: 'all' });
    }, raiz);
    return () => ctx.revert();
  }, [vivo]);

  return (
    <header ref={raiz} id="inicio" className="topo" style={foto ? ({ '--foto': `url("${foto}")` } as React.CSSProperties) : undefined}>
      <nav className={rolou ? 'topo-nav rolou' : 'topo-nav'} aria-label="Navegação principal">
        <a className="topo-marca" href="#inicio">INCELL.</a>
        <div className="topo-links">
          {links.map(([href, nome]) => <a key={href} href={href}>{nome}</a>)}
          <LinkCarrinho />
        </div>
      </nav>

      <div className="texto-hero">
        <p className="chamada">Tecnologia, escolha e confiança</p>
        <h1 id="inicio-titulo" tabIndex={-1}>Seu próximo smartphone está aqui.</h1>
        <p className="descricao">Encontre o smartphone ideal para o seu dia a dia. Grandes marcas, boas escolhas e assistência quando você precisar.</p>
      </div>

      <a className="rolar" href="#vitrine">
        <span>Role para ver</span>
        <span className="mouse" aria-hidden="true" />
      </a>
    </header>
  );
}
