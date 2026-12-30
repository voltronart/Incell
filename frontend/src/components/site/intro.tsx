import { useEffect, useRef } from "react";
import { Mark } from "./logo";
import { PhoneFrame } from "./phone-frame";

type IntroProps = {
  onLive: () => void;
  onGone: () => void;
};

export function Intro({ onLive, onGone }: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const bootRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const skipAction = useRef<() => void>(() => {});
  const done = useRef(false);
  const liveRef = useRef(onLive);
  const goneRef = useRef(onGone);
  liveRef.current = onLive;
  goneRef.current = onGone;

  useEffect(() => {
    const root = rootRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let killed = false;
    let skipped = false;
    let timeline: { kill: () => void } | null = null;

    const finish = () => {
      if (done.current) return;
      done.current = true;
      goneRef.current();
    };

    const skip = () => {
      if (done.current || skipped) return;
      skipped = true;
      timeline?.kill();
      liveRef.current();
      if (!root || reduce) {
        finish();
        return;
      }
      void import("gsap").then(({ default: gsap }) => {
        if (killed || done.current) return;
        gsap.to(root, { opacity: 0, duration: 0.28, onComplete: finish });
      });
    };

    skipAction.current = skip;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
      if (event.key === "Tab") {
        event.preventDefault();
        skipRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    skipRef.current?.focus();
    window.addEventListener("keydown", onKey);

    if (reduce) {
      liveRef.current();
      finish();
    } else {
      void import("gsap")
        .then(({ default: gsap }) => {
          if (killed || skipped || !root) return;
          const phone = phoneRef.current;
          const boot = bootRef.current;
          const home = homeRef.current;
          const fill = fillRef.current;
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          timeline = tl;
          tl.from(phone, { y: 28, scale: 0.94, opacity: 0, duration: 0.7 })
            .from(".boot-item", { y: 10, opacity: 0, stagger: 0.08, duration: 0.4 }, "-=0.3")
            .to(fill, { scaleX: 1, duration: 1.05, ease: "power1.inOut" }, "-=0.1")
            .to(boot, { opacity: 0, duration: 0.28 })
            .to(home, { opacity: 1, duration: 0.4 }, "<")
            .to({}, { duration: 0.45 })
            .add(() => {
              if (!killed && !skipped) liveRef.current();
            })
            .to(phone, { scale: 1.12, duration: 0.5, ease: "power3.in" })
            .to(root, { opacity: 0, duration: 0.4 }, "<0.12")
            .add(finish);
        })
        .catch(() => {
          liveRef.current();
          finish();
        });
    }

    return () => {
      killed = true;
      timeline?.kill();
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="intro-root"
      role="dialog"
      aria-modal="true"
      aria-label="Introdução da Incell"
    >
      <button
        ref={skipRef}
        type="button"
        className="btn btn-ghost absolute top-4 right-4 z-10"
        onClick={() => skipAction.current()}
      >
        Pular
      </button>
      <div ref={phoneRef}>
        <PhoneFrame size="intro">
          <div ref={bootRef} className="boot">
            <Mark className="boot-item size-12" />
            <p className="boot-item display text-4xl">incell</p>
            <p className="boot-item text-sm text-muted">ligando a vitrine</p>
            <div className="boot-item boot-track" aria-hidden="true">
              <span ref={fillRef} className="boot-fill" />
            </div>
          </div>
          <div ref={homeRef} className="intro-home os">
            <div className="os-status">
              <span>09:41</span>
              <span>Incell</span>
            </div>
            <p className="display mt-8 text-3xl">entrou.</p>
            <p className="mt-2 text-sm text-muted">Celulares, acessórios e oficina.</p>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
