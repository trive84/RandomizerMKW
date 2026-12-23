const btnRandom = document.getElementById("btn-random");
const container = document.querySelector(".hero-bottone");
const countButtons = Array.from(document.querySelectorAll("[data-race-count]"));

const COOLDOWN = 5;
const recenti = [];
const VALID_COUNTS = new Set([3, 4, 5, 6, 8, 12, 16, 32]);

let numeroCorse = 1;

function aggiornaStatoBottoni() {
    countButtons.forEach((btn) => {
        const valore = Number(btn.dataset.raceCount);
        const attivo = numeroCorse !== 1 && valore === numeroCorse;
        btn.classList.toggle("is-active", attivo);
        btn.setAttribute("aria-pressed", String(attivo));
    });
}

countButtons.forEach((btn) => {
    const valore = Number(btn.dataset.raceCount);
    if (!VALID_COUNTS.has(valore)) return;

    btn.setAttribute("aria-pressed", "false");

    btn.addEventListener("click", () => {
        // Se clicchi il tasto già attivo, torna alla modalità singola (1)
        numeroCorse = numeroCorse === valore ? 1 : valore;
        aggiornaStatoBottoni();
    });
});

function estraiConCooldown(piste) {
    const filtrati = piste.filter((p) => !recenti.includes(p.id));
    const pool = filtrati.length > 0 ? filtrati : piste;
    const scelta = pool[Math.floor(Math.random() * pool.length)];

    recenti.push(scelta.id);
    if (recenti.length > COOLDOWN) recenti.shift();

    return scelta;
}

function estraiSenzaRipetizioni(piste, quantita) {
    const copia = [...piste];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia.slice(0, Math.min(quantita, copia.length));
}

function creaCardPista(pista, indice = null) {
    const card = document.createElement("section");
    card.className = "pista-card";

    const img = document.createElement("img");
    img.src = `Piste/${pista.img}`;
    img.alt = pista.nome;

    const nome = document.createElement("p");
    nome.className = "pista-nome";
    nome.textContent = indice !== null ? `${indice}. ${pista.nome}` : pista.nome;

    card.append(img, nome);
    return card;
}

btnRandom.addEventListener("click", () => {
    // Rimuove eventuale estrazione precedente (singola o multipla)
    container.querySelectorAll(".pista-card, .piste-grid").forEach((el) => el.remove());

    if (numeroCorse === 1) {
        const scelta = estraiConCooldown(PISTE);
        const card = creaCardPista(scelta);
        container.prepend(card);
        return;
    }

    const estratte = estraiSenzaRipetizioni(PISTE, numeroCorse);
    const grid = document.createElement("div");
    grid.className = "piste-grid";

    estratte.forEach((pista, idx) => {
        grid.append(creaCardPista(pista, idx + 1));
    });

    container.prepend(grid);
});