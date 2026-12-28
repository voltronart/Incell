import { useRef, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Intro from './components/Intro';
import { CarrinhoProvider } from './context/carrinho';
import Admin from './pages/Admin';
import Carrinho from './pages/Carrinho';
import Home from './pages/Home';
import Produto from './pages/Produto';
import './styles/global.css';

export default function App() {
  const site = useRef<HTMLDivElement>(null);
  const [vez, setVez] = useState(0);
  // a intro só toca para quem entra pela página inicial
  const [comIntro] = useState(() => location.pathname === '/');

  return (
    <CarrinhoProvider>
    <BrowserRouter>
      <div id="site" ref={site}>
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/produto/:id" element={<Produto />} />
          <Route path="*" element={<Home onReverIntro={() => { site.current?.scrollTo({ top: 0, behavior: 'instant' }); setVez(vez + 1); }} />} />
        </Routes>
      </div>
      {/* depois do #site: o ref precisa existir quando a intro iniciar */}
      {comIntro && <Intro key={vez} site={site} />}
    </BrowserRouter>
    </CarrinhoProvider>
  );
}
