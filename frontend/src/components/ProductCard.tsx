export default function ProductCard({ nome }: { nome: string }) {
  return (
    <article className="card">
      <div className="foto" />
      <h3>{nome}</h3>
      <p>R$ 0.000,00</p>
      <button className="acao">Comprar</button>
    </article>
  );
}
