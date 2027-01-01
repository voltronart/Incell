import { useState, type FormEvent } from "react";
import { services, whatsAppLink } from "../../data/loja";
import { Conserto3D } from "./conserto-3d";

export function Oficina() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    <section id="oficina" className="py-16 md:py-24" aria-labelledby="oficina-titulo">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="eyebrow">02 — Oficina</p>
        <h2 id="oficina-titulo" className="display mt-3 text-4xl md:text-5xl">
          Quando a tela apaga, a bancada está do lado.
        </h2>
        <p className="mt-4 text-muted">
          Acompanhe um reparo por dentro. Na loja, peça e prazo  são ditos antes de abrir o aparelho.
        </p>
      </div>

      <Conserto3D />

      <form className="mx-auto grid max-w-xl gap-4 px-5" onSubmit={submit} noValidate>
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
          <p role="alert" className="text-sm font-semibold text-accent-soft">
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
    </section>
  );
}