import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';

export default function Intro({ site }: { site: RefObject<HTMLDivElement | null> }) {
  const raiz = useRef<HTMLDivElement>(null);
  const linha = useRef<gsap.core.Timeline | null>(null);
  const [fim, setFim] = useState(false);

  useLayoutEffect(() => {
    const alvo = site.current!;
    const ctx = gsap.context(() => {
      // Recorte da loja com o mesmo formato da tela do aparelho
      const recorte = () => {
        const r = raiz.current!.querySelector('.tela')!.getBoundingClientRect();
        return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 30px)`;
      };
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => { gsap.set(alvo, { clearProps: 'clipPath,visibility' }); setFim(true); },
      });
      linha.current = tl;
      tl.set(alvo, { visibility: 'hidden' })
        .fromTo('.contorno', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8 })
        .fromTo('.tela', { clipPath: 'inset(50% 0% 50% 0% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 30px)', duration: 0.45 })
        .from('.letra', { y: 24, opacity: 0, stagger: 0.07, duration: 0.4 })
        .from('.barra', { scaleY: 0, stagger: 0.12, duration: 0.6, ease: 'elastic.out(1,.45)' })
        .add('abrir', '+=.4')
        .set(alvo, { visibility: 'visible', clipPath: recorte }, 'abrir')
        .to(alvo, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.8, ease: 'expo.inOut' }, 'abrir')
        .from(alvo.querySelectorAll('.entra'), { y: 40, opacity: 0, stagger: 0.08, duration: 0.5 }, 'abrir+=.45');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) tl.progress(1);
    }, raiz);
    return () => ctx.revert();
  }, [site]);

  if (fim) return null;

  return (
    <div ref={raiz}>
      <div className="intro">
        <div className="fone">
          <div className="tela">
            <div className="marca" role="img" aria-label="Incell">
              {[...'Ince'].map((l) => <span className="letra" key={l}>{l}</span>)}
              <span className="barra" /><span className="barra" />
            </div>
          </div>
          <svg viewBox="0 0 220 440" aria-hidden="true">
            <rect className="contorno" x="2" y="2" width="216" height="436" rx="38" pathLength="1" />
          </svg>
        </div>
      </div>
      <button className="pular" onClick={() => linha.current?.progress(1)}>Pular intro</button>
    </div>
  );
}
