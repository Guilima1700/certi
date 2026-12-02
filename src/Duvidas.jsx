import React from "react";
import Icon from "./Icon.jsx";

const termos = [
  [
    "Inteiro teor",
    "Reprodução completa do que consta na matrícula, com todos os atos registrados e averbados.",
  ],
  [
    "Ônus reais",
    "Restrições registradas sobre o imóvel, como hipoteca e penhora.",
  ],
  [
    "Vintenária",
    "Histórico do imóvel nos últimos vinte anos: quem foi o proprietário e quais atos foram registrados.",
  ],
  [
    "Ações reais e pessoais reipersecutórias",
    "Ações judiciais que discutem direitos sobre o imóvel, como a propriedade, ou que buscam recuperá-lo de quem o possui.",
  ],
];

export default function Duvidas({ pedir }) {
  return (
    <section
      id="duvidas"
      className="wrap section faq-grid"
      aria-labelledby="duvidas-titulo"
    >
      <div>
        <h2 id="duvidas-titulo">Antes de solicitar.</h2>
        <p>
          A equipe também orienta quem está reunindo a documentação pela
          primeira vez.
        </p>
        <button
          type="button"
          className="button ink"
          onClick={() => pedir("Orientação especializada")}
        >
          <Icon name="chat" />
          Pedir orientação
        </button>
      </div>
      <div className="faqs">
        <details id="prazos">
          <summary>Qual é o prazo para receber a certidão?</summary>
          <p>
            Para pedidos de imóvel pelo número da matrícula, a estimativa é de
            até 4 horas úteis. Pelo endereço, é de até 5 dias úteis. Os prazos
            contam após o pagamento e a validação dos dados, conforme a
            disponibilidade do órgão emissor. Outros serviços têm prazo
            confirmado no orçamento.
          </p>
        </details>
        <details>
          <summary>Posso pedir sem saber a matrícula?</summary>
          <p>
            Sim. Selecione “Pesquisa de matrícula” e informe à equipe o endereço
            completo, a cidade e o estado do imóvel. A disponibilidade da busca
            depende do cartório responsável.
          </p>
        </details>
        <details>
          <summary>Qual a diferença entre matrícula e escritura?</summary>
          <p>
            A escritura formaliza o negócio entre as partes. A matrícula é o
            registro individual do imóvel, com sua descrição e os atos
            registrados e averbados ao longo do tempo.
          </p>
        </details>
        <details>
          <summary>O que significam os nomes técnicos das certidões?</summary>
          <dl className="glossario">
            {termos.map(([termo, significado]) => (
              <div key={termo}>
                <dt>{termo}</dt>
                <dd>{significado}</dd>
              </div>
            ))}
          </dl>
        </details>
        <details>
          <summary>Como saber quanto vou pagar?</summary>
          <p>
            A equipe verifica o tipo de certidão, a localização e o órgão
            emissor para apresentar o orçamento. Você confere o valor e as
            instruções de pagamento via Pix antes de confirmar.
          </p>
        </details>
        <details>
          <summary>A CERTI atende corretores e imobiliárias?</summary>
          <p>
            Sim. O apoio inclui organização documental, montagem de dossiê
            imobiliário, orientação para regularização e acompanhamento de
            processos.
          </p>
        </details>
      </div>
    </section>
  );
}
