import React from "react";
import Icon from "./Icon.jsx";

export default function Rodape({ pedir }) {
  return (
    <footer className="rodape">
      <div className="wrap rodape-grade">
        <div className="rodape-marca">
          <a className="brand" href="#inicio" aria-label="CERTI, voltar ao início">
            <img src="assets/certi-oficial.webp" alt="" width="64" height="64" />
            <span>
              <b>CERTI</b>
              <small>Certidões imobiliárias</small>
            </span>
          </a>
          <p>
            Certidões, regularização e apoio documental para quem compra, vende
            ou regulariza um imóvel, em todo o Brasil.
          </p>
          <button
            type="button"
            className="button gold"
            onClick={() => pedir("")}
          >
            <Icon name="file-check" />
            Solicitar certidão
          </button>
        </div>
        <nav className="rodape-links" aria-label="Rodapé">
          <p className="rodape-titulo">Nesta página</p>
          <a href="#servicos">Serviços</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#duvidas">Dúvidas frequentes</a>
          <a href="#atendimento">Atendimento pelo WhatsApp</a>
        </nav>
      </div>
      <div className="wrap rodape-base">
        <p>
          * Prazo estimado para pedidos de imóvel pelo número da matrícula,
          contado após o pagamento e a validação dos dados.
        </p>
        <div>
          <div className="rodape-creditos">
            <small>© {new Date().getFullYear()} CERTI</small>
            <small>
              Site desenvolvido pela{" "}
              <a
                href="https://www.instagram.com/crystallcode/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Crystal Code
              </a>
            </small>
          </div>
          <a className="topo" href="#inicio">
            <Icon name="arrow-up" />
            Voltar ao início
          </a>
        </div>
      </div>
    </footer>
  );
}
