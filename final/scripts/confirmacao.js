import { iniciarLayoutComum } from "./ui.js";

iniciarLayoutComum();

const resumo = document.querySelector("#order-summary");
const parametros = new URLSearchParams(window.location.search);

const campos = [
    { nome: "cliente", rotulo: "Solicitante" },
    { nome: "email", rotulo: "E-mail" },
    { nome: "telefone", rotulo: "WhatsApp / telefone" },
    { nome: "modalidade", rotulo: "Modalidade" },
    { nome: "quantidade", rotulo: "Quantidade estimada", formatar: (valor) => `${valor} unidades` },
    { nome: "dataEntrega", rotulo: "Data desejada", formatar: (valor) => valor.split("-").reverse().join("/") },
    { nome: "observacoes", rotulo: "Observações" },
    { nome: "registradoEm", rotulo: "Registrado em" }
];

function criarLinha({ nome, rotulo, formatar }) {
    const valor = parametros.get(nome)?.trim();
    const linha = document.createElement("div");
    const termo = document.createElement("dt");
    const descricao = document.createElement("dd");

    termo.textContent = rotulo;
    descricao.textContent = valor ? (formatar?.(valor) ?? valor) : "Não informado";
    linha.append(termo, descricao);

    return linha;
}

if (parametros.has("cliente")) {
    resumo.replaceChildren(...campos.map(criarLinha));
} else {
    document.querySelector("h1").textContent = "Nenhuma solicitação recebida";
    document.querySelector("#confirmation-text").textContent = "Preencha o formulário de encomendas para ver o resumo do seu pedido aqui.";
}
