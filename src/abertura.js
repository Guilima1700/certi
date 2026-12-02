// A porta envidraçada é o ponto comum entre a fotografia da sala e a fachada.
export default function iniciarAbertura() {
  const eventos = new AbortController();
  const percurso = document.querySelector(".journey");
  const palco = percurso.querySelector(".cover");
  const fachada = palco.querySelector(".hero-photo");
  const sala = palco.querySelector(".room");
  const guia = palco.querySelector(".intro-guide");
  const inicio = palco.querySelector(".hero");
  const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
  const porta = { x: 0.65, y: 0.509, largura: 0.178, altura: 0.188 };
  let geometria;
  let quadro = 0;
  let anterior = -1;

  function suavizar(valor) {
    const t = Math.min(1, Math.max(0, valor));
    return t * t * (3 - 2 * t);
  }

  function desenhar() {
    quadro = 0;
    if (!geometria) return;
    const {
      largura,
      altura,
      distancia,
      topo,
      pontoX,
      pontoY,
      zoomInicial,
      salaW,
      salaH,
    } = geometria;
    const progresso = Math.min(
      1,
      Math.max(0, (window.scrollY - topo) / distancia),
    );
    if (progresso === anterior) return;
    anterior = progresso;

    const recuo = suavizar(progresso / 0.88);
    const zoom = Math.pow(zoomInicial, 1 - recuo);
    const dx = (largura / 2 - pontoX) * (1 - recuo);
    const dy = (altura / 2 - pontoY) * (1 - recuo);
    fachada.style.transform =
      "translate3d(" + dx + "px," + dy + "px,0) scale(" + zoom + ")";
    const escalaSala = zoom / zoomInicial;
    const x = pontoX + dx - (salaW * escalaSala) / 2;
    const y = pontoY + dy - (salaH * escalaSala) / 2;
    sala.style.transform =
      "translate3d(" + x + "px," + y + "px,0) scale(" + escalaSala + ")";
    sala.style.opacity = 1 - suavizar((progresso - 0.51) / 0.32);

    const entrada = suavizar((progresso - 0.59) / 0.32);
    palco.style.setProperty("--entrada", entrada);
    palco.style.setProperty("--subida", (1 - entrada) * 23 + "px");
    guia.style.opacity = 1 - suavizar(progresso / 0.25);
    guia.hidden = progresso >= 0.25;
    // A ação rápida permanece acessível no cabeçalho durante todo o percurso.
    inicio.inert = progresso < 0.63;
  }

  function agendar() {
    if (!quadro && geometria) quadro = requestAnimationFrame(desenhar);
  }

  function medir() {
    if (!percurso.classList.contains("com-percurso")) return;
    const largura = palco.clientWidth;
    const altura = palco.clientHeight;
    const fotoW = Math.max(largura, altura * 1.5);
    const fotoH = fotoW / 1.5;
    const alinhamentoX = matchMedia("(max-width:700px)").matches ? 0.59 : 0.5;
    const pontoX = (largura - fotoW) * alinhamentoX + porta.x * fotoW;
    const pontoY = (altura - fotoH) * 0.55 + porta.y * fotoH;
    const portaW = porta.largura * fotoW;
    const portaH = porta.altura * fotoH;
    // A margem faz a sala preencher a tela antes de a esquadria entrar em cena.
    const zoomInicial = 1.24 * Math.max(largura / portaW, altura / portaH);
    const salaW = portaW * zoomInicial;
    const salaH = portaH * zoomInicial;
    geometria = {
      largura,
      altura,
      pontoX,
      pontoY,
      zoomInicial,
      salaW,
      salaH,
      topo: percurso.getBoundingClientRect().top + window.scrollY,
      distancia: Math.max(1, percurso.offsetHeight - altura),
    };
    fachada.style.transformOrigin = pontoX + "px " + pontoY + "px";
    sala.style.width = salaW + "px";
    sala.style.height = salaH + "px";
    anterior = -1;
    desenhar();
  }

  function configurar() {
    const ativa =
      !preferencia.matches && !sala.dataset.falha && !fachada.dataset.falha;
    percurso.classList.toggle("com-percurso", ativa);
    guia.hidden = !ativa;
    if (ativa) {
      medir();
      return;
    }
    geometria = null;
    anterior = -1;
    inicio.inert = false;
    fachada.style.removeProperty("transform");
  }

  for (const foto of [sala, fachada]) {
    const imagem = foto.querySelector("img");
    const falha = () => {
      foto.dataset.falha = "true";
      configurar();
    };
    imagem.addEventListener("error", falha, { signal: eventos.signal });
    if (imagem.complete && !imagem.naturalWidth) falha();
  }
  guia.querySelector("button").addEventListener(
    "click",
    () => {
      if (!geometria) return;
      window.scrollTo({
        top: geometria.topo + geometria.distancia,
        behavior: "instant",
      });
      desenhar();
      document.querySelector("#titulo").focus({ preventScroll: true });
    },
    { signal: eventos.signal },
  );
  preferencia.addEventListener("change", configurar, {
    signal: eventos.signal,
  });
  window.addEventListener("scroll", agendar, {
    passive: true,
    signal: eventos.signal,
  });
  window.addEventListener("resize", medir, { signal: eventos.signal });
  window.addEventListener("pageshow", medir, { signal: eventos.signal });
  const observer = new ResizeObserver(medir);
  observer.observe(palco);
  configurar();
  return () => {
    eventos.abort();
    observer.disconnect();
    cancelAnimationFrame(quadro);
  };
}
