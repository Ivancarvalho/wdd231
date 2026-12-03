export async function buscarProdutos() {
    try {
        const resposta = await fetch("dados/produtos.json");

        if (!resposta.ok) {
            throw new Error(`Erro HTTP ao buscar o catálogo: ${resposta.status}`);
        }

        return await resposta.json();
    } catch {
        return null;
    }
}
