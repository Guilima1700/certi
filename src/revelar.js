// Efeitos de rolagem: revela elementos ao entrar na tela e mostra o progresso da página.
const reduzido = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let observador;

function obter() {
  if (observador || typeof IntersectionObserver === "undefined")
    return observador;
  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  return observador;
}

export function observar(el, atraso = 0) {
  if (!el || el.classList.contains("reveal")) return;
  const obs = obter();
  if (reduzido() || !obs) return;
  if (atraso) el.style.setProperty("--atraso", atraso + "s");
  el.classList.add("reveal");
  obs.observe(el);
}

const grupos = [
  ".section-head > *",
  ".filters",
  ".cards-more",
  ".roteiro-foto",
  ".roteiro li",
  ".roteiro .ink",
  ".faq-grid > *",
  ".rodape-grade > *",
];

export function iniciar() {
  grupos.forEach((seletor) => {
    document.querySelectorAll(seletor).forEach((el, i) => {
      observar(el, Math.min(i % 4, 3) * 0.09);
    });
  });
  const barra = document.getElementById("progresso");
  if (!barra) return () => {};
  let agendado = false;
  const atualizar = () => {
    agendado = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    const valor = total > 0 ? Math.min(1, scrollY / total) : 0;
    barra.style.transform = "scaleX(" + valor + ")";
  };
  const agendar = () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(atualizar);
  };
  atualizar();
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", agendar);
  return () => {
    removeEventListener("scroll", agendar);
    removeEventListener("resize", agendar);
  };
}
