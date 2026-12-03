const CHAVE_FAVORITOS = "theBrownieFavoritos";

export function obterFavoritos() {
    try {
        const salvos = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS));
        return Array.isArray(salvos) ? salvos : [];
    } catch {
        return [];
    }
}

export function alternarFavorito(id) {
    const favoritos = obterFavoritos();
    const atualizados = favoritos.includes(id)
        ? favoritos.filter((itemId) => itemId !== id)
        : [...favoritos, id];

    try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(atualizados));
        return atualizados;
    } catch {
        return favoritos;
    }
}
