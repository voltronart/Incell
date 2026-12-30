import { useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '../components/site/footer';
import { Intro } from '../components/site/intro';
import { Oficina } from '../components/site/oficina';
import { Topo } from '../components/site/topo';
import Vitrine from '../components/Vitrine';

gsap.registerPlugin(ScrollTrigger);
let introVista = false; // não repete ao voltar de outra página

export default function Home() {
  const [intro, setIntro] = useState(!introVista);
  const [vivo, setVivo] = useState(introVista);

  return (
    <>
      {intro && <Intro onLive={() => setVivo(true)} onGone={() => { introVista = true; setIntro(false); setVivo(true); }} />}
      <div className={vivo ? 'is-live' : undefined}>
        <Topo vivo={vivo} />
        <main className="home-main">
          <Vitrine />
          <Oficina />
        </main>
        <Footer />
      </div>
    </>
  );
}
