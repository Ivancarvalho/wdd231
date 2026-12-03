import { iniciarLayoutComum } from "./ui.js";

iniciarLayoutComum();

const formulario = document.querySelector("#order-form");
const hoje = new Date();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

formulario.elements.dataEntrega.min = `${hoje.getFullYear()}-${mes}-${dia}`;

formulario.addEventListener("submit", () => {
    formulario.elements.registradoEm.value = new Date().toLocaleString("pt-BR");
});
