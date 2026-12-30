import { useEffect, useRef, useState, type FormEvent } from "react";
import { services, whatsAppLink } from "../../data/loja";
import { PhoneFrame } from "./phone-frame";

const pixels = [
  { top: "18%", left: "22%" },
  { top: "46%", left: "70%" },
  { top: "63%", left: "30%" },
  { top: "28%", left: "80%" },
  { top: "74%", left: "58%" },
];

export function Oficina() {
  const rootRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const tearRef = useRef<HTMLDivElement>(null);
  const crackRef = useRef<SVGPathElement>(null);
  const loopRef = useRef<{ kill: () => void } | null>(null);
  const [cycle, setCycle] = useState(0);
  const [fixed, setFixed] = useState(false);
  const [status, setStatus] = useState("Tela piscando, com rachadura.");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    const crack = crackRef.current;
    if (crack) {
      crack.style.strokeDasharray = "1";
      crack.style.strokeDashoffset = reduce ? "0" : "1";
    }
    if (reduce) return;

    void import("gsap").then(({ default: gsap }) => {
      if (dead) return;
      const ui = uiRef.current;
      const screen = screenRef.current;
      const tear = tearRef.current;
      if (!ui || !screen || !tear || !crack) return;

      const play = gsap.timeline();
      play.to(crack, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out" });
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.35 });
      loop
        .to(ui, { x: 7, skewX: 4, duration: 0.05 })
        .to(ui, { x: -5, skewX: -3, duration: 0.05 })
        .to(screen, { opacity: 0.35, duration: 0.04 })
        .to(screen, { opacity: 1, duration: 0.05 })
        .to(tear, { opacity: 0.9, y: 12, duration: 0.08 })
        .to(tear, { opacity: 0, y: 0, duration: 0.18 })
        .to(ui, { x: 0, skewX: 0, duration: 0.12 })
        .to(".dead-pixel", { opacity: 1, stagger: 0.04, duration: 0.05 })
        .to(".dead-pixel", { opacity: 0, duration: 0.2 });
      play.add(loop);
      loopRef.current = play;
    });

    return () => {
      dead = true;
      loopRef.current?.kill();
      loopRef.current = null;
    };
  }, [cycle]);

  function heal() {
    loopRef.current?.kill();
    void import("gsap").then(({ default: gsap }) => {
      const ui = uiRef.current;
      const tear = tearRef.current;
      const crack = crackRef.current;
      gsap
        .timeline()
        .to(tear, { opacity: 0, duration: 0.1 })
        .to(crack, { opacity: 0, duration: 0.35 })
        .to(ui, { x: 0, skewX: 0, opacity: 0, duration: 0.2 })
        .add(() => {
          setFixed(true);
          setStatus("Reparo simulado. Touch calibrado.");
        })
        .to(ui, { opacity: 1, duration: 0.35 });
    });
  }

  function relapse() {
    setFixed(false);
    setStatus("Tela piscando, com rachadura.");
    const crack = crackRef.current;
    if (crack) crack.style.opacity = "1";
    setCycle((value) => value + 1);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nome = String(data.get("nome") ?? "").trim();
    const aparelho = String(data.get("aparelho") ?? "").trim();
    const servico = String(data.get("servico") ?? "");
    const label = services.find((item) => item.id === servico)?.name;
    if (!nome || !aparelho || !label) {
      setError("Preencha nome, aparelho e o serviço.");
      setSent(false);
      return;
    }
    setError(null);
    const text = `Olá, Incell. Sou ${nome}. Quero diagnóstico de ${label} no ${aparelho}.`;
    window.open(whatsAppLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="oficina" className="py-16 md:py-24" aria-labelledby="oficina-titulo" ref={rootRef}>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <div className="lg:col-start-2">
          <p className="eyebrow">02 — Oficina</p>
          <h2 id="oficina-titulo" className="display mt-3 text-4xl md:text-5xl">
            Quando a tela apaga, a bancada está do lado.
          </h2>
          <p className="mt-4 text-muted">
            A animação ao lado é o sintoma: pisca, rasga, marca pixel morto. O reparo de verdade
            acontece na loja, com peça e prazo ditos antes de abrir o aparelho.
          </p>
        </div>

        <div className="flex flex-col items-center lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div aria-hidden="true">
            <PhoneFrame size="lg" screenRef={screenRef}>
              <div ref={uiRef} className="flex h-full flex-col justify-between px-5 pt-12 pb-6">
                {fixed ? (
                  <div>
                    <p className="text-xs tracking-widest text-accent-soft uppercase">incell oficina</p>
                    <p className="display mt-4 text-4xl">Tela nova.</p>
                    <p className="mt-2 text-sm text-muted">Toque responde. Imagem estável.</p>
                  </div>
                ) : (
                  <div>
                    <p className="display text-5xl tabular-nums">09:41</p>
                    <p className="mt-2 text-sm text-muted">sem serviço</p>
                  </div>
                )}
                <div className="grid grid-cols-4 gap-2">
                  {["tel", "msg", "cam", "cfg"].map((slot) => (
                    <span key={slot} className="h-9 rounded-xl bg-surface-2" />
                  ))}
                </div>
              </div>
              {!fixed && (
                <>
                  <div ref={tearRef} className="tear" />
                  <svg className="crack" viewBox="0 0 100 180">
                    <path
                      ref={crackRef}
                      pathLength={1}
                      d="M64 6 L56 38 L74 46 L49 92 L68 104 L42 168 M56 38 L40 52"
                    />
                  </svg>
                  {pixels.map((pixel) => (
                    <span
                      key={`${pixel.top}-${pixel.left}`}
                      className="dead-pixel"
                      style={{ top: pixel.top, left: pixel.left }}
                    />
                  ))}
                </>
              )}
            </PhoneFrame>
          </div>
          <p className="mt-5 text-center text-sm text-muted" aria-live="polite">
            {status}
          </p>
          <button type="button" className="btn btn-ghost mt-4" onClick={fixed ? relapse : heal}>
            {fixed ? "Mostrar a falha de novo" : "Simular o reparo"}
          </button>
        </div>

        <form className="grid gap-4 lg:col-start-2" onSubmit={submit} noValidate>
          <label className="grid gap-2 text-sm font-semibold">
            Nome
            <input className="field font-medium" name="nome" autoComplete="name" placeholder="Seu nome" />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Aparelho
            <input className="field font-medium" name="aparelho" placeholder="Ex.: iPhone 13" />
          </label>
          <fieldset className="grid gap-2">
            <legend className="text-sm font-semibold">Serviço</legend>
            {services.map((service) => (
              <label key={service.id} className="choice">
                <span>
                  <span className="block text-sm font-semibold">{service.name}</span>
                  <span className="text-sm font-medium text-muted">{service.eta}</span>
                </span>
                <input type="radio" name="servico" value={service.id} />
              </label>
            ))}
          </fieldset>
          {error && (
            <p id="form-erro" role="alert" className="text-sm font-semibold text-accent-soft">
              {error}
            </p>
          )}
          {sent && (
            <p className="text-sm text-muted" role="status">
              Abrimos o WhatsApp com o pedido. Se o navegador bloqueou a janela, toque de novo.
            </p>
          )}
          <button className="btn btn-accent" type="submit">
            Pedir diagnóstico
          </button>
        </form>
      </div>
    </section>
  );
}
