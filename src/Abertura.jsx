import React, { useLayoutEffect } from "react";
import Icon from "./Icon.jsx";
import iniciarPercurso from "./percurso.js";

export default function Abertura({ pedir }) {
  useLayoutEffect(iniciarPercurso, []);
  return (
    <>
      <div className="journey" id="inicio">
        <div className="cover">
          <div className="scene" aria-hidden="true">
            <picture className="hero-photo">
              <source
                media="(max-width: 700px)"
                srcSet="assets/hero-mobile.webp"
              />
              <img src="assets/hero.webp" alt="" />
            </picture>
            <picture className="room">
              <source
                media="(prefers-reduced-motion: no-preference) and (max-width: 700px)"
                type="image/avif"
                sizes="max(131vw, 186vh)"
                srcSet="assets/sala-1680.avif 1680w, assets/sala-3000.avif 3000w, assets/sala-4800.avif 4800w"
              />
              <source
                media="(prefers-reduced-motion: no-preference) and (max-width: 700px)"
                sizes="max(131vw, 186vh)"
                srcSet="assets/sala-1680.webp 1680w, assets/sala-3000.webp 3000w, assets/sala-4800.webp 4800w"
              />
              <source
                media="(prefers-reduced-motion: no-preference)"
                srcSet="assets/interior.webp"
              />
              <img
                alt=""
                fetchPriority="high"
                src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
              />
            </picture>
          </div>
          <div className="intro-guide wrap" hidden>
            <div className="scroll-guide">
              <span className="scroll-track" aria-hidden="true"></span>
              <p>
                Role para sair <em>da casa.</em>
              </p>
            </div>
            <button type="button" className="skip-intro">
              Pular abertura
            </button>
          </div>
          <section className="wrap hero" aria-labelledby="titulo">
            <div className="hero-copy">
              <p className="eyebrow">
                <span aria-hidden="true"></span>Assessoria documental imobiliária
              </p>
              <h1 id="titulo" tabIndex="-1">
                Seu imóvel merece
                <br />
                <em>atenção aos detalhes.</em>
              </h1>
              <p>
                Solicite certidões e conheça a situação do seu imóvel antes de
                comprar, vender ou regularizar. A CERTI orienta você em cada
                etapa.
              </p>
              <div className="actions">
                <button className="button gold" onClick={() => pedir("")}>
                  <Icon name="file-check" />
                  Solicitar certidão
                </button>
                <a className="text-link" href="#servicos">
                  Explorar serviços
                </a>
              </div>
            </div>
            <a
              className="deadline"
              href="#prazos"
              onClick={() => (document.getElementById("prazos").open = true)}
              aria-label="Prazo de até 4 horas úteis por matrícula. Consulte as condições."
            >
              <Icon name="clock" />
              <span>
                <small>Por número de matrícula</small>
                <strong>Até 4 horas úteis*</strong>
              </span>
            </a>
          </section>
        </div>
      </div>
      <section className="trust" aria-label="Atendimento da CERTI">
        <div className="wrap trust-inner">
          <div>
            <Icon name="map-pin" />
            <span>Atendimento em todo o Brasil</span>
          </div>
          <div>
            <Icon name="monitor" />
            <span>Solicitação 100% online</span>
          </div>
          <div>
            <Icon name="headset" />
            <span>Suporte especializado</span>
          </div>
        </div>
      </section>
    </>
  );
}
