import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Item = { id: number; quantidade: number };
type Carrinho = {
  itens: Item[];
  adicionar: (id: number, estoque: number) => void;
  definir: (id: number, quantidade: number) => void; // 0 remove
};

const CHAVE = 'incell:carrinho';
const Contexto = createContext<Carrinho | null>(null);

function ler(): Item[] {
  try {
    const salvo: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    if (!Array.isArray(salvo)) return [];
    return salvo.filter((i): i is Item => Number.isInteger(i?.id) && i.id > 0 && Number.isInteger(i?.quantidade) && i.quantidade > 0 && i.quantidade <= 99);
  } catch {
    return [];
  }
}

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState(ler);

  useEffect(() => {
    try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch { /* sem armazenamento: vale só nesta visita */ }
  }, [itens]);

  const definir = (id: number, quantidade: number) =>
    setItens((l) => quantidade <= 0 ? l.filter((i) => i.id !== id) : l.map((i) => (i.id === id ? { id, quantidade } : i)));

  const adicionar = (id: number, estoque: number) =>
    setItens((l) => {
      const atual = l.find((i) => i.id === id);
      if (!atual) return [...l, { id, quantidade: 1 }];
      const quantidade = Math.min(atual.quantidade + 1, estoque, 99);
      return l.map((i) => (i.id === id ? { id, quantidade } : i));
    });

  return <Contexto.Provider value={{ itens, adicionar, definir }}>{children}</Contexto.Provider>;
}

export const useCarrinho = () => useContext(Contexto)!;
