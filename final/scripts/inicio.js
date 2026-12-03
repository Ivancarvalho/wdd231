import { buscarProdutos } from "./dados.js";
import { iniciarLayoutComum, renderizarProdutos, mostrarMensagem, ativarCartoes } from "./ui.js";

iniciarLayoutComum();

const grade = document.querySelector("#featured-grid");
const produtos = await buscarProdutos();

if (produtos) {
    renderizarProdutos(produtos.filter((produto) => produto.destaque), grade);
    ativarCartoes(grade, produtos);
} else {
    mostrarMensagem(grade, "Não foi possível carregar os destaques. Atualize a página para tentar novamente.");
}
