"use strict";

const desenhos = {
  chat:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.6a8.5 8.5 0 1 1 16.4-3.9Z"/><path d="M8 11h8m-8 3h5"/>',
  "file-check":'<path d="M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7Z"/><path d="M14 2v6h5M8 14l2.5 2.5L16 11"/>',
  "file-text":'<path d="M14 2H5v20h14V7ZM14 2v6h5M8 12h7m-7 4h6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  "map-pin":'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  monitor:'<rect x="2" y="3.5" width="20" height="14" rx="2"/><path d="M12 18v3m-5 0h10m-8-10 2 2 4-4"/>',
  headset:'<path d="M3 14v-2a9 9 0 0 1 18 0v4c0 3-2 5-5 5h-3"/><rect x="3" y="11" width="4" height="7" rx="1.5"/><rect x="17" y="11" width="4" height="7" rx="1.5"/>',
  shield:'<path d="m12 2 8 3v6c0 4.5-3.5 8.5-8 11-4.5-2.5-8-6.5-8-11V5Z"/><path d="m8.5 11.5 2.5 2.5 4.5-5"/>',
  files:'<rect x="7" y="3" width="13" height="16" rx="1.5"/><path d="M4 7v15h12M10 8h7m-7 4h7"/>',
  house:'<path d="m2 11 10-8 10 8M5 10v11h14V10M10 21v-7h4v7"/>',
  scale:'<path d="M12 3v17m-5 1h10M4 7l16-2M5 7l-3 7h6ZM18 6l-3 7h6Z"/>',
  landmark:'<path d="m2 8 10-5 10 5H2Zm1 13h18M5 11v7m5-7v7m4-7v7m5-7v7"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  plus:'<path d="M5 12h14M12 5v14"/>'
};
function icone(nome) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+desenhos[nome]+'</svg>';
}
document.querySelectorAll("[data-icon]").forEach(el => el.outerHTML = icone(el.dataset.icon));
const $ = id => document.getElementById(id);
const grupos = catalogo.map(c => c.grupo);
const servicos = catalogo.flatMap(c => c.servicos.map(([nome,descricao,icone]) => ({nome,descricao,icone,grupo:c.grupo})));
const simplificar = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
let grupo = grupos[0];
let expandido = false;

function renderizar() {
  const termo = simplificar($("busca").value);
  const lista = servicos.filter(s => termo ? simplificar([s.nome,s.descricao,s.grupo].join(" ")).includes(termo) : s.grupo === grupo);
  const visiveis = expandido || termo ? lista : lista.slice(0,3);
  $("filtros").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(!termo && b.textContent === grupo)));
  $("cards").replaceChildren();
  for (const item of visiveis) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = '<div class="card-art" aria-hidden="true"><span class="art-lines"></span><span class="folio"><span class="folio-lines"></span><span class="folio-seal">'+icone(item.icone)+'</span></span></div><div class="card-body"><h3></h3><p></p><button type="button">Solicitar serviço<span class="card-action" aria-hidden="true">'+icone("plus")+'</span></button></div>';
    card.querySelector("h3").textContent = item.nome;
    card.querySelector("p").textContent = item.descricao;
    const button = card.querySelector("button");
    button.setAttribute("aria-label","Solicitar "+item.nome);
    button.dataset.request = item.nome;
    $("cards").append(card);
  }
  if (!lista.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.innerHTML = '<strong>Nenhum serviço encontrado</strong><p>Tente outra palavra ou peça ajuda para escolher a certidão.</p><button class="more" data-request="Orientação especializada">Pedir orientação</button>';
    $("cards").append(empty);
  }
  $("more-row").hidden = Boolean(termo) || lista.length <= 3;
  $("more").textContent = expandido ? "Mostrar menos" : "Ver todos os serviços da categoria ("+lista.length+")";
  $("more").setAttribute("aria-expanded",String(expandido));
  $("resultado").textContent = visiveis.length+" de "+lista.length+" serviços exibidos.";
}
for (const nome of grupos) {
  const button = document.createElement("button");
  button.textContent = nome;
  button.onclick = () => {grupo = nome; expandido = false; $("busca").value = ""; renderizar();};
  $("filtros").append(button);
}
$("busca").addEventListener("input", () => {expandido = false; renderizar();});
$("more").onclick = () => {
  expandido = !expandido;
  renderizar();
  if (expandido) $("cards").querySelectorAll("button")[3]?.focus();
  else $("filtros").querySelector('[aria-pressed="true"]').focus();
};
renderizar();

const menu = document.querySelector(".menu");
const nav = $("navigation");
function menuAberto(aberto) {
  nav.classList.toggle("open", aberto);
  menu.setAttribute("aria-expanded",String(aberto));
  menu.setAttribute("aria-label",aberto ? "Fechar menu" : "Abrir menu");
  menu.innerHTML = icone(aberto ? "x" : "menu");
}
menu.onclick = () => menuAberto(!nav.classList.contains("open"));
document.addEventListener("click", e => {
  if (!e.composedPath().includes(menu) && nav.classList.contains("open")) menuAberto(false);
  const button = e.target.closest("[data-request]");
  if (button) abrirPedido(button.dataset.request);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) {menuAberto(false);menu.focus();}
});
const prazo = $("prazos");
function abrirPrazo() {if(location.hash === "#prazos") prazo.open = true;}
document.querySelector(".deadline").onclick = () => {prazo.open = true;};
window.addEventListener("hashchange", abrirPrazo);
abrirPrazo();

const modal = $("pedido");
const select = $("servico");
select.add(new Option("Selecione um serviço",""));
for (const familia of catalogo) {
  const og = document.createElement("optgroup");
  og.label = familia.grupo;
  for (const [nome] of familia.servicos) og.append(new Option(nome,nome));
  select.append(og);
}
function atualizarNota() {
  $("nota").textContent = servicos.find(s => s.nome === select.value)?.descricao || "";
}
function abrirPedido(nome) {
  $("form-pedido").reset();
  select.value = nome || "";
  atualizarNota();
  $("form-pedido").hidden = false;
  $("resumo").hidden = true;
  $("intro-pedido").hidden = false;
  $("copy-status").textContent = "";
  modal.showModal();
  select.focus();
}
select.onchange = atualizarNota;
modal.querySelector(".close").onclick = () => modal.close();
modal.addEventListener("click", e => {
  const b = modal.getBoundingClientRect();
  if(e.target === modal && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) modal.close();
});
const numeroValido = /^55\d{10,11}$/.test(whatsappComercial);
const continuar = document.createElement("a");
continuar.className = "button gold";
continuar.target = "_blank";
continuar.rel = "noopener noreferrer";
continuar.textContent = numeroValido ? "Conversar com a CERTI" : "Escolher contato no WhatsApp";
$("resumo").insertBefore(continuar, document.querySelector(".modal-actions"));
$("form-pedido").onsubmit = event => {
  event.preventDefault();
  const local = $("local").value.trim();
  const mensagem = "Olá, equipe CERTI! Gostaria de um orçamento para "+select.value+"."+(local ? "\nCidade e estado: "+local+"." : "")+"\nQuais dados são necessários e qual é o prazo?";
  $("mensagem").value = mensagem;
  continuar.href = "https://wa.me/"+(numeroValido ? whatsappComercial : "")+"?text="+encodeURIComponent(mensagem);
  $("handoff-info").textContent = numeroValido ? "Envie a mensagem no WhatsApp para iniciar o atendimento." : "Selecione a conversa da CERTI nos seus contatos do WhatsApp para enviar o pedido. Você também pode copiar a mensagem.";
  $("resumo").hidden = false;
  $("form-pedido").hidden = true;
  $("intro-pedido").hidden = true;
  continuar.focus();
};
$("editar").onclick = () => {
  $("resumo").hidden = true;
  $("intro-pedido").hidden = false;
  $("form-pedido").hidden = false;
  $("copy-status").textContent = "";
  select.focus();
};
$("copiar").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("mensagem").value);
    $("copy-status").textContent = "Mensagem copiada.";
  } catch {
    $("mensagem").focus();
    $("mensagem").select();
    $("copy-status").textContent = "Texto selecionado. Use a opção Copiar do seu dispositivo.";
  }
};

