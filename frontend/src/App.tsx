import { useRef, useState } from 'react';
import Intro from './components/Intro';
import Home from './pages/Home';
import './styles/global.css';

export default function App() {
  const site = useRef<HTMLDivElement>(null);
  const [vez, setVez] = useState(0);

  return (
    <>
      <div id="site" ref={site}>
        <Home onReverIntro={() => { site.current?.scrollTo({ top: 0, behavior: 'instant' }); setVez(vez + 1); }} />
      </div>
      {/* depois do #site: o ref precisa existir quando a intro iniciar */}
      <Intro key={vez} site={site} />
    </>
  );
}