import React, { useEffect, useState } from "react";
import Icon from "./Icon.jsx";

const links = [
  ["servicos", "Serviços"],
  ["como-funciona", "Como funciona"],
  ["duvidas", "Dúvidas"],
];

export default function Cabecalho({ pedir }) {
  const [menu, setMenu] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [ativo, setAtivo] = useState("");

  // O cabeçalho ganha corpo assim que a página sai do topo.
  useEffect(() => {
    const atualizar = () => setRolou(window.scrollY > 24);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, []);

  // Marca no menu a seção que cruza o meio da tela.
  useEffect(() => {
    const secoes = links
      .map(([id]) => document.getElementById(id))
      .filter(Boolean);
    const visiveis = new Set();
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) visiveis.add(e.target.id);
          else visiveis.delete(e.target.id);
        }
        const atual = links.find(([id]) => visiveis.has(id));
        setAtivo(atual ? atual[0] : "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secoes.forEach((s) => observador.observe(s));
    return () => observador.disconnect();
  }, []);

  // Menu móvel: fecha ao clicar fora, com Esc e ao voltar para a tela larga.
  useEffect(() => {
    if (!menu) return;
    const fora = (e) => {
      if (!e.target.closest(".menu")) setMenu(false);
    };
    const escapar = (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        document.querySelector(".menu").focus();
      }
    };
    const larga = matchMedia("(min-width: 861px)");
    const redimensionar = () => larga.matches && setMenu(false);
    document.addEventListener("click", fora);
    document.addEventListener("keydown", escapar);
    larga.addEventListener("change", redimensionar);
    return () => {
      document.removeEventListener("click", fora);
      document.removeEventListener("keydown", escapar);
      larga.removeEventListener("change", redimensionar);
    };
  }, [menu]);

  return (
    <>
      <a className="skip" href="#servicos">
        Ir para os serviços
      </a>
      <header className={"topbar" + (rolou || menu ? " solido" : "")}>
        <div className="wrap topbar-inner">
          <a className="brand" href="#inicio" aria-label="CERTI, início">
            <img src="assets/certi-oficial.webp" alt="" width="64" height="64" />
            <span>
              <b>CERTI</b>
              <small>Certidões imobiliárias</small>
            </span>
          </a>
          <nav
            id="navigation"
            className={menu ? "open" : ""}
            aria-label="Navegação principal"
          >
            {links.map(([id, rotulo]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={ativo === id ? "location" : undefined}
                onClick={() => setMenu(false)}
              >
                {rotulo}
              </a>
            ))}
            <button
              type="button"
              className="button gold nav-cta"
              onClick={() => {
                setMenu(false);
                pedir("");
              }}
            >
              <Icon name="file-check" />
              Solicitar certidão
            </button>
          </nav>
          <button
            type="button"
            className="button line-light header-cta"
            onClick={() => pedir("Orientação especializada")}
          >
            <Icon name="chat" />
            <span className="wide-label">Fale com a CERTI</span>
            <span className="small-label">Contato</span>
          </button>
          <button
            type="button"
            className="menu"
            aria-controls="navigation"
            aria-expanded={menu}
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? "x" : "menu"} />
          </button>
        </div>
      </header>
    </>
  );
}
