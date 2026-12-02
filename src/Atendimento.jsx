import React from "react";
import { catalogo } from "./servicos.js";
import Icon from "./Icon.jsx";
import "./atendimento.css";

import { numero, direto } from "./contato.js";

function iniciarConversa(event) {
  event.preventDefault();
  const dados = new FormData(event.currentTarget);
  const linhas = ["Olá, equipe CERTI! Gostaria de atendimento."];
  for (const [pergunta, resposta] of dados) {
    if (resposta.trim()) linhas.push(pergunta + ": " + resposta.trim());
  }
  window.location.assign("https://wa.me/" + (direto ? numero : "") + "?text=" + encodeURIComponent(linhas.join("\n")));
}

export default function Atendimento() {
  return <section id="atendimento" className="atendimento" aria-labelledby="atendimento-titulo">
    <div className="wrap atendimento-grade">
      <div className="atendimento-intro">
        <p className="eyebrow"><span aria-hidden="true"/>Atendimento pelo WhatsApp</p>
        <h2 id="atendimento-titulo">Como podemos ajudar?</h2>
        <p>Conte o que você precisa. Suas respostas vão juntas em uma mensagem que você pode revisar antes de enviar.</p>
      </div>
      <form onSubmit={iniciarConversa}>
        <label>Qual serviço você procura?
          <select name="Serviço" required defaultValue="">
            <option value="" disabled>Selecione um serviço</option>
            <option>Preciso de ajuda para escolher</option>
            {catalogo.map(({grupo, servicos}) => <optgroup key={grupo} label={grupo}>{servicos.map(([nome]) => <option key={nome}>{nome}</option>)}</optgroup>)}
          </select>
        </label>
        <label>Para qual finalidade?
          <select name="Finalidade" required defaultValue="">
            <option value="" disabled>Selecione a finalidade</option>
            {["Comprar um imóvel","Vender um imóvel","Financiar um imóvel","Regularizar documentação","Outra finalidade"].map(opcao => <option key={opcao}>{opcao}</option>)}
          </select>
        </label>
        <label>Qual a cidade e o estado? <small>Opcional</small>
          <input name="Localidade" maxLength={110} placeholder="Ex. Campinas, SP"/>
        </label>
        <label>Tem o número da matrícula? <small>Opcional</small>
          <select name="Matrícula" defaultValue=""><option value="">Selecione, se for o caso</option><option>Tenho a matrícula</option><option>Tenho apenas o endereço</option><option>Não sei informar</option></select>
        </label>
        <label className="campo-amplo">Algo mais que a equipe precisa saber? <small>Opcional</small>
          <textarea name="Observações" maxLength={500} rows={3} placeholder="Ex. Preciso do documento até sexta-feira."/>
        </label>
        <div className="campo-amplo">
          <button type="submit" className="button gold"><Icon name="chat"/>Continuar no WhatsApp</button>
          {!direto && <p className="contato-aviso">Ao abrir o WhatsApp, selecione o contato da CERTI para enviar.</p>}
        </div>
      </form>
    </div>
  </section>;
}
