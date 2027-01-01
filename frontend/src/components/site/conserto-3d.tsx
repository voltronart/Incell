import { useEffect, useRef, useState } from "react";

const passos = [
  ["Chegou trincado", "Tela quebrada é o começo. Role para acompanhar o reparo."],
  ["Abrimos com cuidado", "Primeiro sai a tela, depois a estrutura e a traseira."],
  ["Diagnóstico", "Bateria, placa e câmeras conferidas uma a uma."],
  ["Remontagem", "Cada peça volta para o seu lugar."],
  ["Pronto para usar", "Tela nova. Agora peça o seu diagnóstico abaixo."],
];

export function Conserto3D() {
  const trackRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    let dead = false;
    let clean = () => {};

    void Promise.all([
      import("three"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([THREE, { RoomEnvironment }, { default: gsap }, { ScrollTrigger }]) => {
      const host = hostRef.current;
      const track = trackRef.current;
      if (dead || !host || !track) return;
      gsap.registerPlugin(ScrollTrigger);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const mat = (color: number, metalness = 0.9, roughness = 0.3) =>
        new THREE.MeshStandardMaterial({ color, metalness, roughness });
      const azul = mat(0x15356e);
      const escuro = mat(0x11141a, 0.5, 0.45);
      const aco = mat(0x9aa4b2, 1);
      const pcb = mat(0x0d3b3a, 0.3, 0.6);

      const contorno = (w: number, h: number, r: number, p = new THREE.Shape()) => {
        const x = -w / 2;
        const y = -h / 2;
        p.moveTo(x + r, y);
        p.lineTo(x + w - r, y);
        p.quadraticCurveTo(x + w, y, x + w, y + r);
        p.lineTo(x + w, y + h - r);
        p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        p.lineTo(x + r, y + h);
        p.quadraticCurveTo(x, y + h, x, y + h - r);
        p.lineTo(x, y + r);
        p.quadraticCurveTo(x, y, x + r, y);
        return p as InstanceType<typeof THREE.Shape>;
      };

      const phone = new THREE.Group();
      scene.add(phone);
      const grupo = () => {
        const g = new THREE.Group();
        phone.add(g);
        return g;
      };
      const vidro = grupo();
      const tela = grupo();
      const moldura = grupo();
      const traseira = grupo();
      const bateria = grupo();
      const placa = grupo();
      const cameras = grupo();

      const peca = (
        g: InstanceType<typeof THREE.Group>,
        w: number, h: number, d: number, r: number,
        m: InstanceType<typeof THREE.Material>,
        x = 0, y = 0, z = 0,
        furo?: InstanceType<typeof THREE.Path>,
      ) => {
        const forma = contorno(w, h, r);
        if (furo) forma.holes.push(furo);
        const geo = new THREE.ExtrudeGeometry(forma, { depth: d, bevelEnabled: false });
        const mesh = new THREE.Mesh(geo, m);
        mesh.position.set(x, y, z - d / 2);
        g.add(mesh);
        return mesh;
      };

      peca(tela, 3.4, 7.18, 0.04, 0.4, mat(0x0d2a66, 0.4, 0.2), 0, 0, 0.16);
      peca(moldura, 3.6, 7.4, 0.4, 0.5, azul, 0, 0, 0, contorno(3.38, 7.18, 0.4, new THREE.Path() as never));
      peca(traseira, 3.5, 7.3, 0.06, 0.46, azul, 0, 0, -0.21);
      peca(bateria, 2.5, 3.9, 0.14, 0.18, escuro, -0.25, -0.9);
      peca(bateria, 0.6, 0.3, 0.05, 0.03, aco, -0.25, 1.15);
      peca(placa, 1.6, 2.3, 0.07, 0.1, pcb, 0.7, 2.3);
      [[0.5, 2.8], [1.1, 2.2], [0.5, 1.7]].forEach(([x, y]) =>
        peca(placa, 0.55, 0.55, 0.08, 0.05, escuro, x, y, 0.07));
      peca(cameras, 1.4, 1.6, 0.12, 0.3, aco, -0.85, 2.6, -0.28);
      [3, 2.2].forEach((y) => peca(cameras, 0.6, 0.6, 0.08, 0.29, escuro, -0.85, y, -0.38));

      // vidro com a rachadura desenhada
      peca(vidro, 3.52, 7.32, 0.04, 0.46,
        new THREE.MeshStandardMaterial({ color: 0x7fa6ff, transparent: true, opacity: 0.16, roughness: 0.05 }),
        0, 0, 0.21);
      const desenho = document.createElement("canvas");
      desenho.width = 340;
      desenho.height = 720;
      const ctx = desenho.getContext("2d")!;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      [[[220, 20], [190, 200], [250, 260], [160, 420], [230, 480], [140, 700]],
       [[190, 200], [60, 280]], [[160, 420], [40, 520]], [[250, 260], [330, 240]]].forEach((linha) => {
        ctx.beginPath();
        linha.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.stroke();
      });
      const trinca = new THREE.Mesh(
        new THREE.PlaneGeometry(3.3, 7),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(desenho), transparent: true }),
      );
      trinca.position.z = 0.24;
      vidro.add(trinca);

      const estado = { p: 0 };
      let atual = 0;
      const tween = gsap.to(estado, {
        p: 1,
        ease: "none",
        scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 1 },
      });

      let distancia = 18;
      const ajustar = () => {
        const { clientWidth: w, clientHeight: h } = host;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        distancia = Math.max(18, 10 / camera.aspect);
      };
      const observer = new ResizeObserver(ajustar);
      observer.observe(host);
      ajustar();

      const s = THREE.MathUtils.smoothstep;
      renderer.setAnimationLoop(() => {
        const p = estado.p;
        // depois de 65% o caminho é percorrido ao contrário
        const q = p < 0.65 ? p : Math.max(0, 0.6 * (1 - (p - 0.65) / 0.27));
        const a = s(q, 0.08, 0.24);
        const b = s(q, 0.22, 0.34);
        const c = s(q, 0.34, 0.46);
        const d = s(q, 0.44, 0.56);
        vidro.position.z = 3.4 * a;
        tela.position.z = 2.5 * a;
        moldura.position.z = 1 * b;
        traseira.position.z = -2.8 * b;
        cameras.position.z = -2.9 * b - 0.9 * d;
        bateria.position.z = -1.5 * c;
        placa.position.z = 0.4 * d;
        trinca.visible = p < 0.62;
        const aberto = s(q, 0.08, 0.5);
        phone.rotation.set(0.06, -0.35 - 0.9 * aberto, 0);
        camera.position.z = distancia * (1 + 0.4 * aberto);
        renderer.render(scene, camera);

        const i = p < 0.08 ? 0 : p < 0.34 ? 1 : p < 0.65 ? 2 : p < 0.93 ? 3 : 4;
        if (i !== atual) {
          atual = i;
          setPasso(i);
        }
      });

      clean = () => {
        renderer.setAnimationLoop(null);
        observer.disconnect();
        tween.scrollTrigger?.kill();
        tween.kill();
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            o.geometry.dispose();
            o.material.dispose();
          }
        });
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      dead = true;
      clean();
    };
  }, []);

  return (
    <div ref={trackRef} className="relative" style={{ height: "450vh" }}>
      <div className="sticky top-0 flex h-screen flex-col">
        <div ref={hostRef} className="min-h-0 flex-1" aria-hidden="true" />
        <div className="mx-auto min-h-32 max-w-md px-5 pb-8 text-center" aria-live="polite">
          <p className="display text-3xl">{passos[passo][0]}</p>
          <p className="mt-2 text-muted">{passos[passo][1]}</p>
        </div>
      </div>
    </div>
  );
}