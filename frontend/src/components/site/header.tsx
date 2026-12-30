import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { contact, nav, whatsAppLink } from "../../data/loja";
import { LinkCarrinho } from "../BotaoCarrinho";
import { Logo } from "./logo";

const wa = whatsAppLink("Olá, Incell. Quero falar com a loja.");

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const marker = window.innerHeight * 0.35;
      let next = "";
      for (const item of nav) {
        const node = document.getElementById(item.id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= marker) next = item.id;
      }
      setActive(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header id="topo" className="site-header fixed inset-x-0 top-0 z-40" data-scrolled={scrolled}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex" aria-label="Seções">
          {nav.map((item) => (
            <a key={item.id} href={item.href} className="nav-link" data-active={active === item.id}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <LinkCarrinho />
          <a className="btn btn-accent h-11 w-11 px-0 md:w-auto md:px-4" href={wa} aria-label="Falar no WhatsApp">
            <MessageCircle className="size-5" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center text-fg md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="menu-mobile" className="fixed inset-0 top-16 z-30 bg-bg px-6 pt-8 md:hidden">
          <nav className="flex flex-col" aria-label="Menu">
            {nav.map((item) => (
              <a key={item.id} href={item.href} className="menu-link" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              href={contact.instagramUrl}
              className="menu-link text-muted"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              Instagram
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
