import { obterFavoritos, alternarFavorito } from "./storage.js";

export function iniciarLayoutComum() {
    const botaoMenu = document.querySelector("#menu-btn");
    const menu = document.querySelector("#nav-menu");

    botaoMenu.addEventListener("click", () => {
        const aberto = menu.classList.toggle("open");
        botaoMenu.textContent = aberto ? "✕" : "☰";
        botaoMenu.setAttribute("aria-expanded", aberto);
        botaoMenu.setAttribute("aria-label", `${aberto ? "Fechar" : "Abrir"} menu de navegação`);
    });

    document.querySelector("#currentyear").textContent = new Date().getFullYear();
    document.querySelector("#ultima-modificacao").textContent = `Última modificação: ${document.lastModified}`;
}

export function mostrarMensagem(grade, mensagem) {
    grade.innerHTML = `<p class="grid-message">${mensagem}</p>`;
}

export function renderizarProdutos(produtos, grade) {
    const favoritos = obterFavoritos();

    grade.innerHTML = produtos.map((produto) => {
        const favorito = favoritos.includes(produto.id);

        return `
            <article class="product-card">
                <img class="product-photo" src="${produto.imagem}" alt="${produto.alt}" width="480" height="360" loading="lazy">
                <div class="product-head">
                    <span class="badge">${produto.linha}</span>
                    <h3>${produto.nome}</h3>
                </div>
                <div class="product-content">
                    <p>${produto.descricao}</p>
                    <p class="product-meta">
                        <span>${produto.preco}</span>
                        <span>${produto.peso} • ${produto.proteina} de proteína</span>
                    </p>
                    <div class="product-actions">
                        <button type="button" class="solid-btn details-btn" data-id="${produto.id}">Ver detalhes<span class="visually-hidden">: ${produto.nome}</span></button>
                        <button type="button" class="fav-btn" data-id="${produto.id}" aria-pressed="${favorito}"><span aria-hidden="true">${favorito ? "★" : "☆"}</span> Favorito<span class="visually-hidden">: ${produto.nome}</span></button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function configurarModal(produtos) {
    const modal = document.querySelector("#product-modal");

    modal.querySelector("#close-modal-btn").addEventListener("click", () => modal.close());
    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            modal.close();
        }
    });

    return (id) => {
        const produto = produtos.find((item) => item.id === id);
        const campos = ["nome", "linha", "descricao", "preco", "peso", "calorias", "proteina", "validade", "ingredientes"];

        campos.forEach((campo) => {
            modal.querySelector(`#modal-${campo}`).textContent = produto[campo];
        });

        modal.showModal();
    };
}

export function ativarCartoes(grade, produtos, aoFavoritar) {
    const abrirModal = configurarModal(produtos);

    grade.addEventListener("click", (evento) => {
        const botao = evento.target.closest("button[data-id]");
        if (!botao) {
            return;
        }

        const id = Number(botao.dataset.id);

        if (botao.classList.contains("details-btn")) {
            abrirModal(id);
            return;
        }

        const favorito = alternarFavorito(id).includes(id);
        botao.setAttribute("aria-pressed", favorito);
        botao.querySelector("[aria-hidden]").textContent = favorito ? "★" : "☆";
        aoFavoritar?.(botao);
    });
}
