import Footer from '../components/Footer';
import Nav from '../components/Nav';
import ProductCard from '../components/ProductCard';

const blocos = (itens: string[]) => (
  <div className="grade">{itens.map((i) => <div className="card" key={i}>{i}</div>)}</div>
);

export default function Home({ onReverIntro }: { onReverIntro: () => void }) {
  return (
    <>
      <Nav />
      <header>
        <div className="entra">
          <h1>Seu próximo celular está aqui.</h1>
          <p>Espaço para o texto da sua campanha principal.</p>
          <a className="acao" href="#destaques">Ver celulares</a>
        </div>
        <div className="aparelho entra" aria-hidden="true" />
      </header>
      <main>
        <section id="destaques">
          <h2>Destaques</h2>
          <div className="grade">{['A', 'B', 'C', 'D'].map((m) => <ProductCard nome={`Modelo ${m}`} key={m} />)}</div>
        </section>
        <section id="categorias"><h2>Categorias</h2>{blocos(['Lançamentos', 'Ofertas', 'Acessórios'])}</section>
        <section id="vantagens"><h2>Por que comprar na Incell</h2>{blocos(['Entrega (defina o prazo)', 'Garantia (defina as condições)', 'Pagamento (defina as formas)'])}</section>
        <section id="novidades" className="faixa">
          <h2>Receba as ofertas</h2>
          <input type="email" placeholder="Seu e-mail" aria-label="Seu e-mail" />
          <button className="acao">Cadastrar</button>
        </section>
      </main>
      <Footer onReverIntro={onReverIntro} />
    </>
  );
}
