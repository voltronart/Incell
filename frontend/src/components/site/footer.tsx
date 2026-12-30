import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { contact, whatsAppLink } from "../../data/loja";
import { Logo } from "./logo";

const wa = whatsAppLink("Olá, Incell. Quero falar com a loja.");

export function Footer() {
  return (
    <footer id="contato" className="bg-surface pt-16 pb-10" aria-labelledby="contato-titulo">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <Logo />
          <h2 id="contato-titulo" className="display mt-6 text-3xl">
            Vitrine na frente. Oficina atrás.
          </h2>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Celulares, acessórios e assistência em Planaltina.
          </p>
        </div>

        <div className="rounded-3xl bg-bg p-6 hairline">
          <MapPin className="size-5 text-accent-soft" />
          <p className="display mt-4 text-2xl">{contact.address}</p>
          <p className="mt-1 text-muted">{contact.neighborhood}</p>
          <a className="btn btn-ghost mt-6" href={contact.mapsUrl} target="_blank" rel="noreferrer">
            Como chegar
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <a className="rounded-2xl bg-bg px-5 py-4 no-underline hairline" href={`tel:+${contact.phoneE164}`}>
            <span className="eyebrow">Telefone</span>
            <span className="mt-1 block text-lg font-semibold text-fg">{contact.phoneDisplay}</span>
          </a>
          <a
            className="flex items-center justify-between gap-3 rounded-2xl bg-bg px-5 py-4 no-underline hairline"
            href={wa}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <span className="eyebrow">WhatsApp</span>
              <span className="mt-1 block font-semibold text-fg">Chamar a loja</span>
            </span>
            <MessageCircle className="size-5 text-accent-soft" />
          </a>
          <a
            className="flex items-center justify-between gap-3 rounded-2xl bg-accent px-5 py-4 text-accent-ink no-underline"
            href={contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <span className="text-xs font-semibold tracking-widest uppercase">Instagram</span>
              <span className="mt-1 block text-lg font-semibold">{contact.instagram}</span>
            </span>
            <Instagram className="size-5" />
          </a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-line px-5 pt-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Incell</p>
        <p>Preços sujeitos à confirmação de estoque.</p>
      </div>
    </footer>
  );
}
