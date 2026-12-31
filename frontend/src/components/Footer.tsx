import { useEffect, useState } from 'react';
import { urlApi } from '../services/configuracao';
export default function Footer({ onReverIntro }: { onReverIntro: () => void }) {
  const [status, setStatus] = useState('verificando...');

  useEffect(() => {
    fetch(urlApi('/api/health'))
      .then((r) => r.json())
      .then((d: { api: string; banco: string }) => setStatus(`API: ${d.api} | Banco: ${d.banco}`))
      .catch(() => setStatus('API indisponível'));
  }, []);

  return (
    <footer>
      <span className="logo">Incell</span>
      <small>© 2026 Incell</small>
      <small role="status">{status}</small>
      <button className="acao" onClick={onReverIntro}>Rever intro</button>
    </footer>
  );
}
