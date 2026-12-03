import { buscarProdutos } from "./dados.js";
import { obterFavoritos } from "./storage.js";
import { iniciarLayoutComum, renderizarProdutos, mostrarMensagem, ativarCartoes } from "./ui.js";

iniciarLayoutComum();

const grade = document.querySelector("#catalog-grid");
const status = document.querySelector("#catalog-status");
const botoesFiltro = document.querySelectorAll(".filter-btn");
const produtos = await buscarProdutos();
let filtroAtual = "todos";

function filtrar(filtro) {
    if (filtro === "todos") {
        return produtos;
    }

    if (filtro === "favoritos") {
        const favoritos = obterFavoritos();
        return produtos.filter((produto) => favoritos.includes(produto.id));
    }

    return produtos.filter((produto) => produto.linha === filtro);
}

function atualizarContadores() {
    botoesFiltro.forEach((botao) => {
        botao.querySelector(".filter-count").textContent = `(${filtrar(botao.dataset.filter).length})`;
    });
}

function mostrarCatalogo() {
    const lista = filtrar(filtroAtual);
    status.textContent = `Mostrando ${lista.length} de ${produtos.length} produtos`;

    if (lista.length === 0) {
        mostrarMensagem(grade, "Você ainda não tem favoritos. Volte ao filtro Todos e toque em Favorito.");
    } else {
        renderizarProdutos(lista, grade);
    }
}

if (produtos) {
    atualizarContadores();
    mostrarCatalogo();

    botoesFiltro.forEach((botao) => {
        botao.addEventListener("click", () => {
            filtroAtual = botao.dataset.filter;
            botoesFiltro.forEach((outro) => outro.setAttribute("aria-pressed", outro === botao));
            mostrarCatalogo();
        });
    });

    ativarCartoes(grade, produtos, () => {
        atualizarContadores();

        if (filtroAtual === "favoritos") {
            mostrarCatalogo();
            document.querySelector('[data-filter="favoritos"]').focus();
        }
    });
} else {
    status.textContent = "";
    mostrarMensagem(grade, "Não foi possível carregar o catálogo. Atualize a página para tentar novamente.");
}
