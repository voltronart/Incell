import { ArrowUpRight } from "lucide-react";
import { PhoneFrame } from "./phone-frame";

const apps = [
  { href: "#vitrine", label: "Celulares" },
  { href: "#vitrine", label: "Acessórios" },
  { href: "#oficina", label: "Oficina" },
  { href: "#contato", label: "Contato" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16" aria-labelledby="inicio-titulo">
      <div className="hero-grid" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[minmax(0,1.15fr)_auto] md:py-20">
        <div>
          <p className="eyebrow">Planaltina · GO</p>
          <h1 id="inicio-titulo" tabIndex={-1} className="display mt-4 text-5xl text-fg md:text-7xl">
            Várias marcas. Uma bancada só.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Celulares, acessórios e assistência em um só lugar. Escolha na vitrine e feche o pedido pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-accent" href="#vitrine">
              Ver a vitrine
              <ArrowUpRight className="size-4" />
            </a>
            <a className="btn btn-ghost" href="#oficina">
              Agendar oficina
            </a>
          </div>
        </div>
        <div className="flex justify-center" data-float>
          <PhoneFrame size="hero">
            <div className="os">
              <div className="os-status">
                <span className="tabular-nums">09:41</span>
                <span>5G</span>
              </div>
              <p className="display mt-6 text-2xl">o que você procura</p>
              <p className="mt-1 text-xs text-muted">toque e desce na página</p>
              <div className="os-apps">
                {apps.map((app) => (
                  <a key={app.label} className="os-app" href={app.href}>
                    {app.label}
                    <ArrowUpRight className="size-4 text-accent-soft" />
                  </a>
                ))}
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
