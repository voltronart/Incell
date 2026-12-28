import { LinkCarrinho } from './BotaoCarrinho';

export default function Nav() {
  return (
    <nav aria-label="Principal">
      <span className="logo">Incell</span>
      <a href="#destaques">Destaques</a>
      <a href="#categorias">Categorias</a>
      <a href="#vantagens">Vantagens</a>
      <a href="#novidades">Novidades</a>
      <LinkCarrinho />
    </nav>
  );
}
