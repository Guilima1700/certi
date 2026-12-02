import React from "react";
import Icon from "./Icon.jsx";
import "./processo.css";

const etapas = [
  [
    "Escolha a certidão",
    "Informe o documento que procura. Para pedidos de imóvel, a equipe pode começar pelo número da matrícula ou pelo endereço completo.",
  ],
  [
    "Confira o orçamento",
    "A CERTI verifica os dados e informa o valor, o prazo estimado e as condições do serviço. Você confere tudo antes de confirmar o pagamento.",
  ],
  [
    "Receba o documento",
    "Com os dados e o pagamento validados, a equipe acompanha o pedido junto ao órgão emissor e orienta você sobre a entrega.",
  ],
];

export default function ComoFunciona({ pedir }) {
  return (
    <section
      className="roteiro section"
      id="como-funciona"
      aria-labelledby="roteiro-titulo"
    >
      <div className="wrap roteiro-layout">
        <div className="roteiro-foto">
          <img src="assets/arquitetura.webp" loading="lazy" alt="" />
          <h2 id="roteiro-titulo">
            Do pedido
            <br />
            <em>ao documento.</em>
          </h2>
        </div>
        <div className="roteiro-conteudo">
          <ol>
            {etapas.map(([titulo, descricao], i) => (
              <li key={titulo}>
                <span className="marco" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{titulo}</h3>
                  <p>{descricao}</p>
                </div>
              </li>
            ))}
          </ol>
          <button type="button" className="button ink" onClick={() => pedir("")}>
            <Icon name="file-check" />
            Iniciar solicitação
          </button>
        </div>
      </div>
    </section>
  );
}
