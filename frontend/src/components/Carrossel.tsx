/// <reference types="vite/client" />
import gsap from 'gsap';
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { marcas } from '../data/marcas';

// Fotos em src/assets/marcas, com o nome da marca: apple.jpg, samsung.png...
const fotos = import.meta.glob<string>('../assets/marcas/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });
const foto = (marca: string) =>
  Object.entries(fotos).find(([caminho]) => caminho.split('/').pop()!.split('.')[0].toLowerCase() === marca.toLowerCase())?.[1];

const total = marcas.length;
// distância circular até o card ativo
const diferenca = (i: number, ativo: number) => {
  const d = i - ativo;
  return d > total / 2 ? d - total : d < -total / 2 ? d + total : d;
};

export default function Carrossel() {
  const [ativo, setAtivo] = useState(0);
  const cartoes = useRef<(HTMLElement | null)[]>([]);
  const arraste = useRef({ inicio: 0, x: 0, apertado: false, moveu: false });
  const primeiro = useRef(true);
  const avancar = (passos: number) => setAtivo((a) => (a + passos + total) % total);

  function posicionar(duracao: number, deslocamento = 0) {
    const distancia = (cartoes.current[0]?.offsetWidth ?? 0) * 0.92;
    const progresso = distancia ? Math.max(-1, Math.min(1, deslocamento / distancia)) : 0;
    cartoes.current.forEach((cartao, i) => {
      if (!cartao) return;
      const d = diferenca(i, ativo);
      const visual = Math.abs(d + progresso);
      gsap.to(cartao, {
        x: d * distancia + deslocamento,
        y: visual * 8,
        scale: Math.max(0.72, 1 - visual * 0.105),
        opacity: Math.abs(d) > 2 ? 0 : 1 - visual * 0.16,
        zIndex: 100 - Math.abs(d),
        rotationY: d * -3,
        duration: duracao,
        ease: 'power3.out',
        overwrite: true,
      });
    });
  }

  const semAnimacao = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  useLayoutEffect(() => {
    posicionar(primeiro.current || semAnimacao() ? 0 : 0.65);
    primeiro.current = false;
  }, [ativo]);

  useEffect(() => {
    const ajustar = () => posicionar(0);
    addEventListener('resize', ajustar);
    return () => removeEventListener('resize', ajustar);
  }, [ativo]);

  function apertar(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    arraste.current = { inicio: e.clientX, x: 0, apertado: true, moveu: false };
  }

  function mover(e: PointerEvent<HTMLDivElement>) {
    const a = arraste.current;
    if (!a.apertado) return;
    a.x = e.clientX - a.inicio;
    // captura só depois de arrastar, para não engolir o clique
    if (!a.moveu && Math.abs(a.x) > 7) {
      a.moveu = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (a.moveu) posicionar(0, a.x);
  }

  function soltar() {
    const a = arraste.current;
    if (!a.apertado) return;
    a.apertado = false;
    if (Math.abs(a.x) > 45) avancar(a.x < 0 ? 1 : -1);
    else if (a.moveu) posicionar(0.4);
  }

  function clicar(e: MouseEvent, i: number) {
    const d = diferenca(i, ativo);
    if (arraste.current.moveu) e.preventDefault();
    else if (d !== 0) {
      e.preventDefault();
      avancar(d);
    }
    arraste.current.moveu = false;
  }

  return (
    <div className="carrossel">
      <div className="trilho" onPointerDown={apertar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} onPointerLeave={soltar}>
        {marcas.map((marca, i) => (
          <article key={marca} ref={(el) => { cartoes.current[i] = el; }} className={i === ativo ? 'cartao ativo' : 'cartao'}
            style={{ pointerEvents: Math.abs(diferenca(i, ativo)) <= 1 ? 'auto' : 'none' }}>
            {foto(marca) && <img src={foto(marca)} alt="" draggable={false} />}
            <Link className="camada" to={`/marca/${marca.toLowerCase()}`} draggable={false} tabIndex={i === ativo ? 0 : -1}
              aria-label={`Ver produtos ${marca}`} onClick={(e) => clicar(e, i)}>
              <span>{marca.toUpperCase()}</span>
              <small>Ver produtos</small>
            </Link>
          </article>
        ))}
      </div>
      <nav className="indicadores" aria-label="Selecionar marca">
        {marcas.map((marca, i) => (
          <button key={marca} type="button" aria-label={`Selecionar ${marca}`} aria-current={i === ativo ? 'true' : undefined} onClick={() => setAtivo(i)} />
        ))}
      </nav>
    </div>
  );
}
