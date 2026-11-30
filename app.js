
const CARDS_PER_BOOSTER = 5;

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

// REMETS ICI TA LISTE COMPLETE DE PERSONNAGES.
// Exemple :
// "GTA": "Common:Lamar;Rare:Franklin;Legendary:Trevor"

const characterLists = {
    // TES CATEGORIES ET TES PERSONNAGES
};

const STORAGE_KEY = "zubraCollection";

let characters = [];
let collection = {};
let currentBooster = [];
let currentCardIndex = 0;

const $ = id => document.getElementById(id);

function slugify(text) {
    return text.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "")
        .trim();
}

function initializeCharacters() {
    characters = [];

    for (const [game, list] of Object.entries(characterLists)) {
        if (typeof list !== "string") continue;

        list.split(";").forEach(entry => {
            const separator = entry.indexOf(":");
            if (separator === -1) return;

            const rarity = entry.slice(0, separator).trim();
            const name = entry.slice(separator + 1).trim();

            if (!name || !Object.hasOwn(DROP_RATES, rarity)) return;

            characters.push({
                name,
                game,
                rarity,
                image: `images/${slugify(name)}.jpg`
            });
        });
    }
}

function loadCollection() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

        collection = saved && typeof saved === "object" && !Array.isArray(saved)
            ? saved
            : {};
    } catch {
        collection = {};
    }
}

function saveCollection() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch (error) {
        console.error("Erreur de sauvegarde :", error);
    }
}

function pickCharacter() {
    const available = Object.entries(DROP_RATES)
        .filter(([rarity]) =>
            characters.some(character => character.rarity === rarity)
        );

    if (!available.length) return null;

    const total = available.reduce((sum, item) => sum + item[1], 0);
    let roll = Math.random() * total;

    for (const [rarity, weight] of available) {
        roll -= weight;

        if (roll < 0) {
            const pool = characters.filter(c => c.rarity === rarity);
            return pool[Math.floor(Math.random() * pool.length)];
        }
    }

    return null;
}

function openBooster() {
    if (!characters.length) {
        alert("Aucun personnage chargé ! Ajoute ta liste dans characterLists dans app.js.");
        return;
    }

    currentBooster = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        const character = pickCharacter();
        if (character) currentBooster.push(character);
    }

    if (!currentBooster.length) return;

    currentBooster.forEach(character => {
        const key = `${character.game}::${character.name}`;
        collection[key] = (Number(collection[key]) || 0) + 1;
    });

    saveCollection();

    currentCardIndex = 0;

    $("booster-section").classList.add("hidden");
    $("finished").classList.add("hidden");
    $("reveal-container").classList.remove("hidden");

    displayCollection();
    showCard();
}

function showCard() {
    const character = currentBooster[currentCardIndex];
    if (!character) return;

    const image = $("character-image");

    image.onerror = () => {
        image.onerror = null;
        image.src = "images/default.svg";
    };

    image.src = character.image;
    image.alt = character.name;

    $("character-game").textContent = character.game;
    $("character-name").textContent = character.name;

    const rarity = $("character-rarity");
    rarity.textContent = character.rarity;
    rarity.className = `rarity-${character.rarity.toLowerCase()}`;

    $("card-counter").textContent =
        `Carte ${currentCardIndex + 1} / ${currentBooster.length}`;

    const card = $("card");
    card.classList.remove("flipped");

    $("next-card").textContent =
        currentCardIndex === currentBooster.length - 1
            ? "TERMINER"
            : "CARTE SUIVANTE";

    requestAnimationFrame(() => card.classList.add("flipped"));
}

function nextCard() {
    if (!currentBooster.length) return;

    if (currentCardIndex < currentBooster.length - 1) {
        currentCardIndex++;
        showCard();
    } else {
        finishBooster();
    }
}

function finishBooster() {
    $("reveal-container").classList.add("hidden");
    $("finished").classList.remove("hidden");

    displayBoosterResults();
}

function backHome() {
    currentBooster = [];
    currentCardIndex = 0;

    $("finished").classList.add("hidden");
    $("reveal-container").classList.add("hidden");
    $("booster-section").classList.remove("hidden");
    $("card").classList.remove("flipped");

    showPage("home-page");
}

function makeMiniCard(character, quantity = null) {
    const item = document.createElement("article");
    item.className = "mini-card";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = character.name;

    image.onerror = () => {
        image.onerror = null;
        image.src = "images/default.svg";
    };

    const name = document.createElement("strong");
    name.textContent = character.name;

    const game = document.createElement("p");
    game.textContent = character.game;

    const rarity = document.createElement("p");
    rarity.textContent = character.rarity;
    rarity.className = `rarity-${character.rarity.toLowerCase()}`;

    item.append(image, name, game, rarity);

    if (quantity !== null) {
        const amount = document.createElement("p");
        amount.className = "quantity";
        amount.textContent = `Possédé : ${quantity}`;
        item.append(amount);
    }

    return item;
}

function displayBoosterResults() {
    const results = $("booster-results");
    results.replaceChildren();

    currentBooster.forEach(character => {
        results.append(makeMiniCard(character));
    });
}

function displayCollection() {
    const container = $("collection");
    if (!container) return;

    const gameFilter = $("game-filter");
    const selectedGame = gameFilter.value;

    const entries = Object.entries(collection).map(([key, quantity]) => {
        const separator = key.indexOf("::");
        if (separator === -1) return null;

        const game = key.slice(0, separator);
        const name = key.slice(separator + 2);

        const character = characters.find(c =>
            c.game === game && c.name === name
        );

        return character
            ? { character, quantity: Number(quantity) || 0 }
            : null;
    }).filter(Boolean);

    const total = entries.reduce((sum, entry) => sum + entry.quantity, 0);

    $("collection-count").textContent = `${total} cartes`;
    $("collection-unique").textContent = `${entries.length} personnages`;

    gameFilter.replaceChildren(new Option("Tous les univers", "all"));

    [...new Set(characters.map(c => c.game))].sort().forEach(game => {
        gameFilter.append(new Option(game, game));
    });

    gameFilter.value = [...gameFilter.options].some(o => o.value === selectedGame)
        ? selectedGame
        : "all";

    const query = $("collection-search").value.toLowerCase().trim();
    const game = gameFilter.value;
    const rarity = $("rarity-filter").value;
    const sort = $("sort-filter").value;

    const order = {
        Mythic: 6,
        Legendary: 5,
        Epic: 4,
        Rare: 3,
        Uncommon: 2,
        Common: 1
    };

    const filtered = entries.filter(({ character }) =>
        character.name.toLowerCase().includes(query) &&
        (game === "all" || character.game === game) &&
        (rarity === "all" || character.rarity === rarity)
    );

    filtered.sort((a, b) => {
        if (sort === "quantity") return b.quantity - a.quantity;
        if (sort === "rarity") return order[b.character.rarity] - order[a.character.rarity];

        return a.character.name.localeCompare(b.character.name, "fr");
    });

    container.replaceChildren();

    if (!filtered.length) {
        container.textContent = entries.length
            ? "Aucune carte trouvée."
            : "Ta collection est vide. Ouvre un booster !";
        return;
    }

    filtered.forEach(({ character, quantity }) => {
        container.append(makeMiniCard(character, quantity));
    });
}

function showPage(targetPage) {
    const page = $(targetPage);

    if (!page || !page.classList.contains("app-page")) return;

    document.querySelectorAll(".app-page").forEach(element => {
        element.classList.toggle("active", element === page);
    });

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle("active", button.dataset.page === targetPage);
    });

    if (targetPage === "collection-page") {
        displayCollection();
    }
}

// GESTION DES CLICS
document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.page) {
        showPage(button.dataset.page);
        return;
    }

    switch (button.id) {
        case "open-booster":
        case "restart":
            openBooster();
            break;

        case "next-card":
            nextCard();
            break;

        case "back-home":
            backHome();
            break;
    }
});

// FILTRES
["collection-search", "game-filter", "rarity-filter", "sort-filter"]
    .forEach(id => {
        const control = $(id);
        if (!control) return;

        control.addEventListener("input", displayCollection);
        control.addEventListener("change", displayCollection);
    });

// DÉMARRAGE
function startZubra() {
    initializeCharacters();
    loadCollection();
    displayCollection();

    console.log("ZUBRA chargé :", characters.length, "personnages");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startZubra, { once: true });
} else {
    startZubra();
}
