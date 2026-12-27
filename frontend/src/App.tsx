
import { useEffect, useState } from 'react';

export default function App() {
  const [status, setStatus] = useState('verificando...');

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d: { api: string; banco: string }) => setStatus(`API: ${d.api} | Banco: ${d.banco}`))
      .catch(() => setStatus('API indisponível'));
  }, []);

  return (
    <main>
      <h1>Incell</h1>
      <p role="status">{status}</p>
    </main>
  );
}