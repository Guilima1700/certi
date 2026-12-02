import React, { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { catalogo } from "./servicos.js";

export default function Pedido({ inicial, fechar }) {
  const dialogo = useRef(null),
    campo = useRef(null),
    mensagemRef = useRef(null),
    link = useRef(null);
  const [servico, setServico] = useState(inicial),
    [cidade, setCidade] = useState(""),
    [resumo, setResumo] = useState(false),
    [aviso, setAviso] = useState("");
  useEffect(() => {
    const el = dialogo.current;
    el.showModal();
    campo.current.focus();
    return () => el.close();
  }, []);
  useEffect(() => {
    if (resumo) link.current.focus();
    else campo.current.focus();
  }, [resumo]);
  const descricao = catalogo
    .flatMap((c) => c.servicos)
    .find((s) => s[0] === servico)?.[1];
  const mensagem =
    "Olá, equipe CERTI! Gostaria de um orçamento para " +
    servico +
    "." +
    (cidade.trim() ? "\nCidade e estado: " + cidade.trim() + "." : "") +
    "\nQuais dados são necessários e qual é o prazo?";
  const numero = import.meta.env.VITE_WHATSAPP_COMERCIAL || "";
  const direto = /^55\d{10,11}$/.test(numero);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setAviso("Mensagem copiada.");
    } catch {
      mensagemRef.current.select();
      setAviso("Texto selecionado. Use a opção Copiar do seu dispositivo.");
    }
  }
  return (
    <dialog
      ref={dialogo}
      id="pedido"
      aria-labelledby="pedido-title"
      onCancel={fechar}
      onClick={(e) => {
        if (e.target !== dialogo.current) return;
        const r = e.target.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          fechar();
      }}
    >
      <div className="modal-head">
        <span className="modal-mark">
          <Icon name="file-check" />
        </span>
        <button
          type="button"
          className="close"
          aria-label="Fechar solicitação"
          onClick={fechar}
        >
          <Icon name="x" />
        </button>
      </div>
      <h2 id="pedido-title">Solicitar certidão</h2>
      {!resumo ? (
        <>
          <p>Escolha o serviço para preparar seu pedido de orçamento.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setResumo(true);
            }}
          >
            <label htmlFor="servico">Serviço desejado</label>
            <select
              ref={campo}
              required
              id="servico"
              value={servico}
              onChange={(e) => setServico(e.target.value)}
            >
              <option value="">Selecione um serviço</option>
              {catalogo.map((c) => (
                <optgroup key={c.grupo} label={c.grupo}>
                  {c.servicos.map(([nome]) => (
                    <option key={nome}>{nome}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="service-note">{descricao}</div>
            <label htmlFor="local">
              Cidade e estado <small>(opcional)</small>
            </label>
            <input
              id="local"
              value={cidade}
              maxLength="110"
              placeholder="Ex. Campinas, SP"
              onChange={(e) => setCidade(e.target.value)}
            />
            <button className="button gold">Preparar solicitação</button>
          </form>
        </>
      ) : (
        <div>
          <label htmlFor="mensagem">Mensagem para a equipe CERTI</label>
          <textarea
            ref={mensagemRef}
            id="mensagem"
            readOnly
            rows="5"
            value={mensagem}
          />
          <p id="handoff-info">
            {direto
              ? "Envie a mensagem no WhatsApp para iniciar o atendimento."
              : "Selecione a conversa da CERTI nos seus contatos do WhatsApp para enviar o pedido. Você também pode copiar a mensagem."}
          </p>
          <a
            ref={link}
            className="button gold"
            target="_blank"
            rel="noopener noreferrer"
            href={
              "https://wa.me/" +
              (direto ? numero : "") +
              "?text=" +
              encodeURIComponent(mensagem)
            }
          >
            {direto ? "Conversar com a CERTI" : "Escolher contato no WhatsApp"}
          </a>
          <div className="modal-actions">
            <button type="button" className="button outline" onClick={copiar}>
              Copiar mensagem
            </button>
            <button
              type="button"
              className="more"
              onClick={() => {
                setResumo(false);
                setAviso("");
              }}
            >
              Editar pedido
            </button>
          </div>
          <span role="status">{aviso}</span>
        </div>
      )}
    </dialog>
  );
}
