import Carrossel from './Carrossel';

export default function Vitrine() {
  return (
    <section id="vitrine" className="vitrine-destaque">
      <h2 className="display mt-3 text-4xl md:text-6xl titulo-marcas">Escolha sua marca.</h2>
      <Carrossel />
    </section>
  );
}