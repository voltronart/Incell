import { useEffect, useState } from 'react';
import { urlApi } from './configuracao';
export type Produto = {
  id: number; nome: string; marca: string; categoria: 'celular' | 'acessorio';
  descricao: string; preco_centavos: number; estoque: number;
};

export const preco = (centavos: number) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

type Estado<T> = { url: string; dados?: T; erro?: number };

// erro guarda o status HTTP (0 = sem conexão)
export function useApi<T>(url: string) {
  const [estado, setEstado] = useState<Estado<T>>({ url });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();
    setEstado({ url });
    fetch(urlApi(url), { signal: controle.signal })
      .then(async (r) => {
        if (!r.ok) return setEstado({ url, erro: r.status });
        setEstado({ url, dados: (await r.json()) as T });
      })
      .catch(() => { if (!controle.signal.aborted) setEstado({ url, erro: 0 }); });
    return () => controle.abort();
  }, [url, tentativa]);

  const atual = estado.url === url ? estado : { url };
  return { ...atual, recarregar: () => setTentativa((t) => t + 1) };
}
