import { lugares } from "../data/lugares.mjs";

// Menu Hambúrguer Responsivo
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        menuBtn.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
    });
}

// Rodapé Dinâmico
const currentYearSpan = document.querySelector("#currentyear");
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}

const ultimaModificacaoP = document.querySelector("#ultimaModificacao");
if (ultimaModificacaoP) {
    ultimaModificacaoP.textContent = `Última Modificação: ${document.lastModified}`;
}

// Mensagem de última visita com localStorage
const visitBanner = document.querySelector("#visit-banner");
const visitMessage = document.querySelector("#visit-message");
const closeVisitBtn = document.querySelector("#close-visit-btn");
const visitKey = "camaraSobreLastVisit";
const msPerDay = 86400000;

function getVisitMessage(lastVisit, now) {
    if (!lastVisit) {
        return "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
    }

    const elapsed = now - lastVisit;
    if (elapsed < msPerDay) {
        return "Já voltou? Que legal!";
    }

    const days = Math.floor(elapsed / msPerDay);
    return `Seu último acesso foi há ${days} ${days === 1 ? "dia" : "dias"}.`;
}

if (visitMessage) {
    const now = Date.now();
    const lastVisit = Number(localStorage.getItem(visitKey));
    visitMessage.textContent = getVisitMessage(lastVisit, now);
    localStorage.setItem(visitKey, String(now));
}

if (closeVisitBtn && visitBanner) {
    closeVisitBtn.addEventListener("click", () => {
        visitBanner.style.display = "none";
    });
}

// Cartões dos pontos de interesse e modal "Saiba mais"
const placesGrid = document.querySelector("#places-grid");
const placeModal = document.querySelector("#place-modal");
const modalTitle = document.querySelector("#modal-place-title");
const modalAddress = document.querySelector("#modal-place-address");
const modalDetails = document.querySelector("#modal-place-details");
const closeModalBtn = document.querySelector("#close-place-modal");

function createPlaceCard(lugar, index) {
    const card = document.createElement("article");
    card.className = `place-card card-${index + 1}`;

    card.innerHTML = `
        <h2>${lugar.nome}</h2>
        <figure>
            <img src="${lugar.imagem}" alt="${lugar.alt}" width="300" height="200" loading="lazy">
            <figcaption>Imagem ilustrativa. Foto: ${lugar.foto} / Pexels</figcaption>
        </figure>
        <address>${lugar.endereco}</address>
        <p>${lugar.descricao}</p>
        <button type="button" class="learn-more-btn">Saiba mais</button>
    `;

    card.querySelector(".learn-more-btn").addEventListener("click", () => openPlaceModal(lugar));
    return card;
}

function openPlaceModal(lugar) {
    if (!placeModal) return;

    modalTitle.textContent = lugar.nome;
    modalAddress.textContent = lugar.endereco;
    modalDetails.textContent = lugar.detalhes;
    placeModal.showModal();
}

if (placesGrid) {
    placesGrid.append(...lugares.map(createPlaceCard));
}

if (closeModalBtn && placeModal) {
    closeModalBtn.addEventListener("click", () => placeModal.close());

    // Fecha ao clicar fora da caixa (backdrop)
    placeModal.addEventListener("click", (event) => {
        if (event.target === placeModal) {
            placeModal.close();
        }
    });
}
