import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./estilo.css";
import "./percurso.css";
import Cabecalho from "./Cabecalho.jsx";
import Abertura from "./Abertura.jsx";
import Catalogo from "./Catalogo.jsx";
import ComoFunciona from "./ComoFunciona.jsx";
import Duvidas from "./Duvidas.jsx";
import Atendimento from "./Atendimento.jsx";
import Rodape from "./Rodape.jsx";
import Pedido from "./Pedido.jsx";
import { iniciar } from "./revelar.js";

function App() {
  const [pedido, pedir] = useState(null);
  useEffect(() => {
    function destino() {
      const elemento = document.getElementById(location.hash.slice(1));
      if (elemento instanceof HTMLDetailsElement) elemento.open = true;
      elemento?.scrollIntoView({ behavior: "instant" });
    }
    destino();
    window.addEventListener("hashchange", destino);
    return () => window.removeEventListener("hashchange", destino);
  }, []);
  useEffect(() => iniciar(), []);
  return (
    <>
      <div id="progresso" className="progresso" aria-hidden="true" />
      <Cabecalho pedir={pedir} />
      <main>
        <Abertura pedir={pedir} />
        <Catalogo pedir={pedir} />
        <ComoFunciona pedir={pedir} />
        <Duvidas pedir={pedir} />
        <Atendimento />
      </main>
      <Rodape pedir={pedir} />
      {pedido !== null && (
        <Pedido inicial={pedido} fechar={() => pedir(null)} />
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
