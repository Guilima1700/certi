import React, { useState } from "react";
import Icon from "./Icon.jsx";
import { catalogo } from "./servicos.js";
import { observar } from "./revelar.js";

const LIMITE_INICIAL = 3;

const normalizar = (valor) =>
  valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function Card({ item, pedir, indice }) {
  const [nome, descricao, desenho] = item;
  return (
    <article
      className="card"
      ref={(el) => observar(el, (indice % 3) * 0.08)}
    >
      <div className="card-art" aria-hidden="true">
        <span className="art-lines" />
        <span className="folio">
          <span className="folio-lines" />
          <span className="folio-seal">
            <Icon name={desenho} />
          </span>
        </span>
      </div>
      <div className="card-body">
        <span className="card-icon" aria-hidden="true">
          <Icon name={desenho} />
        </span>
        <h3>{nome}</h3>
        <p>{descricao}</p>
        <button
          type="button"
          aria-label={"Solicitar " + nome}
          onClick={() => pedir(nome)}
        >
          Solicitar serviço
          <span className="card-action">
            <Icon name="arrow-up-right" />
          </span>
        </button>
      </div>
    </article>
  );
}

export default function Catalogo({ pedir }) {
  const [grupo, setGrupo] = useState(catalogo[0].grupo);
  const [busca, setBusca] = useState("");
  const [expandido, setExpandido] = useState(false);
  const termo = normalizar(busca);
  const lista = catalogo.flatMap((c) =>
    c.servicos.filter(([nome, descricao]) =>
      termo
        ? normalizar([nome, descricao, c.grupo].join(" ")).includes(termo)
        : grupo === c.grupo,
    ),
  );
  const recolhivel = !termo && lista.length > LIMITE_INICIAL;
  const visiveis =
    recolhivel && !expandido ? lista.slice(0, LIMITE_INICIAL) : lista;
  return (
    <section
      className="catalog wrap section"
      id="servicos"
      aria-labelledby="catalog-title"
    >
      <div className="section-head">
        <div>
          <h2 id="catalog-title">De qual certidão você precisa?</h2>
          <p className="lead">
            Escolha uma categoria ou busque pelo nome do documento.
          </p>
        </div>
        <label className="search">
          <Icon name="search" />
          <input
            id="busca"
            type="search"
            aria-label="Buscar serviço em todo o catálogo"
            placeholder="Buscar um serviço"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </label>
      </div>
      <div
        className="filters"
        id="filtros"
        role="group"
        aria-label="Categorias de serviços"
      >
        {catalogo.map((c) => (
          <button
            type="button"
            key={c.grupo}
            aria-pressed={!termo && grupo === c.grupo}
            onClick={() => {
              setBusca("");
              setGrupo(c.grupo);
              setExpandido(false);
            }}
          >
            {c.grupo}
            <span className="count" aria-hidden="true">
              {c.servicos.length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {termo
          ? lista.length + " serviços encontrados em todo o catálogo."
          : lista.length + " serviços exibidos em " + grupo + "."}
      </p>
      {termo && (
        <p className="result-info" aria-hidden="true">
          {lista.length === 1
            ? "1 serviço encontrado"
            : lista.length + " serviços encontrados"}{" "}
          em todo o catálogo.
        </p>
      )}
      <div className="cards" id="catalog-cards">
        {visiveis.map((item, i) => (
          <Card item={item} key={item[0]} pedir={pedir} indice={i} />
        ))}
        {!lista.length && (
          <div className="empty">
            <strong>Nenhum serviço encontrado</strong>
            <p>Tente outra palavra ou peça ajuda para escolher a certidão.</p>
            <button
              type="button"
              className="more"
              onClick={() => pedir("Orientação especializada")}
            >
              Pedir orientação
            </button>
          </div>
        )}
      </div>
      {recolhivel && (
        <div className="cards-more">
          <button
            type="button"
            className="more"
            aria-expanded={expandido}
            aria-controls="catalog-cards"
            onClick={() => setExpandido((v) => !v)}
          >
            {expandido
              ? "Ver menos serviços"
              : "Ver todos os serviços da categoria (" + lista.length + ")"}
          </button>
        </div>
      )}
    </section>
  );
}
