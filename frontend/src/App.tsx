import { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { CarrinhoProvider } from './context/carrinho';
import Admin from './pages/Admin';
import Carrinho from './pages/Carrinho';
import Home from './pages/Home';
import Marca from './pages/Marca';
import Produto from './pages/Produto';
import './styles/global.css';

function Interna() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return <div className="interna"><Outlet /></div>;
}

export default function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Interna />}>
            <Route path="/admin" element={<Admin />} />
            <Route path="/carrinho" element={<Carrinho />} />
            <Route path="/marca/:slug" element={<Marca />} />
            <Route path="/produto/:id" element={<Produto />} />
          </Route>
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}