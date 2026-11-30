
// ==========================================
// ZUBRA - SYSTEME DE BOOSTERS ET COLLECTION
// ==========================================

const CARDS_PER_BOOSTER = 5;

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

const RARITY_ORDER = [
    "Mythic",
    "Legendary",
    "Epic",
    "Rare",
    "Uncommon",
    "Common"
];

function slugify(text) {
    return text.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "");
}

// Création des personnages depuis characterLists
const characters = [];

for (const [game, list] of Object.entries(characterLists)) {
    list.trim().split(";").filter(Boolean).forEach(entry => {
        const separator = entry.indexOf(":");
        const rarity = entry.slice(0, separator).trim();
        const name = entry.slice(separator + 1).trim();

        characters.push({
            name,
            game,
            rarity,
            image: `images/${slugify(name)}.jpg`
        });
    });
}

console.log("Personnages chargés :", characters.length);

// ==========================================
// ELEMENTS HTML
// ==========================================

const boosterButton = document.getElementById("open-booster");
const boosterSection = document.getElementById("booster-section");
const revealContainer = document.getElementById("reveal-container");
const finishedSection = document.getElementById("finished");
const nextButton = document.getElementById("next-card");
const restartButton = document.getElementById("restart");

let currentBooster = [];
let currentCardIndex = 0;

// ==========================================
// SAUVEGARDE COLLECTION
// ==========================================

function loadCollection() {
    try {
        return JSON.parse(localStorage.getItem("zubraCollection") || "{}");
    } catch {
        return {};
    }
}

let collection = loadCollection();

function saveCollection() {
    localStorage.setItem("zubraCollection", JSON.stringify(collection));
}

// ==========================================
// TIRAGE DES CARTES
// ==========================================

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function pickCharacter() {
    const available = Object.entries(DROP_RATES)
        .filter(([rarity]) =>
            characters.some(character => character.rarity === rarity)
        );

    const total = available.reduce((sum, entry) => sum + entry[1], 0);
    let roll = Math.random() * total;
    let selected = available[available.length - 1][0];

    for (const [rarity, weight] of available) {
        roll -= weight;

        if (roll < 0) {
            selected = rarity;
            break;
        }
    }

    const pool = characters.filter(character => character.rarity === selected);

    return randomItem(pool);
}

// ==========================================
// OUVERTURE DU BOOSTER
// ==========================================

function openBooster() {
    if (!characters.length) {
        alert("Aucun personnage n'a été chargé.");
        return;
    }

    currentBooster = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        currentBooster.push(pickCharacter());
    }

    currentCardIndex = 0;

    // Les 5 cartes sont ajoutées dès l'ouverture
    currentBooster.forEach(character => {
        const key = `${character.game}::${character.name}`;
        collection[key] = (collection[key] || 0) + 1;
    });

    saveCollection();
    displayCollection();

    boosterSection.classList.add("hidden");
    finishedSection.classList.add("hidden");
    revealContainer.classList.remove("hidden");

    showCard();
}

// ==========================================
// AFFICHAGE D'UNE CARTE
// ==========================================

function showCard() {
    const character = currentBooster[currentCardIndex];

    const image = document.getElementById("character-image");
    const name = document.getElementById("character-name");
    const rarity = document.getElementById("character-rarity");
    const game = document.getElementById("character-game");
    const counter = document.getElementById("card-counter");
    const card = document.getElementById("card");

    image.onerror = function () {
        this.onerror = null;
        this.src = "images/default.jpg";
    };

    image.src = character.image;
    name.textContent = character.name;
    game.textContent = character.game;
    rarity.textContent = character.rarity;
    counter.textContent = `Carte ${currentCardIndex + 1} / ${CARDS_PER_BOOSTER}`;

    rarity.className = `rarity-${character.rarity.toLowerCase()}`;

    // Relance l'animation de retournement
    card.className = `card rarity-${character.rarity.toLowerCase()}`;

    requestAnimationFrame(() => {
        card.classList.add("flipped");
    });

    nextButton.textContent =
        currentCardIndex === CARDS_PER_BOOSTER - 1
            ? "TERMINER"
            : "CARTE SUIVANTE";
}

// ==========================================
// CARTE SUIVANTE
// ==========================================

function nextCard() {
    currentCardIndex++;

    if (currentCardIndex >= CARDS_PER_BOOSTER) {
        finishBooster();
        return;
    }

    showCard();
}

// ==========================================
// FIN DU BOOSTER
// ==========================================

function finishBooster() {
    revealContainer.classList.add("hidden");
    finishedSection.classList.remove("hidden");

    displayBoosterResults();
    displayCollection();
}

function displayBoosterResults() {
    const container = document.getElementById("booster-results");
    container.innerHTML = "";

    currentBooster.forEach(character => {
        const card = createSmallCard(character, 1);
        container.appendChild(card);
    });
}

// ==========================================
// CREATION DES CARTES
// ==========================================

function createSmallCard(character, quantity) {
    const item = document.createElement("article");
    item.className = "collection-item";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = character.name;

    image.onerror = function () {
        this.onerror = null;
        this.src = "images/default.jpg";
    };

    const name = document.createElement("strong");
    name.textContent = character.name;

    const game = document.createElement("p");
    game.textContent = character.game;

    const rarity = document.createElement("p");
    rarity.textContent = character.rarity;
    rarity.className = `rarity-${character.rarity.toLowerCase()}`;

    const count = document.createElement("p");
    count.className = "quantity";
    count.textContent = `Possédé : ${quantity}`;

    item.append(image, name, game, rarity, count);

    return item;
}

// ==========================================
// FILTRES ET CATEGORIES
// ==========================================

function populateGameFilter() {
    const filter = document.getElementById("game-filter");

    Object.keys(characterLists).forEach(game => {
        const option = document.createElement("option");
        option.value = game;
        option.textContent = game;
        filter.appendChild(option);
    });
}

function displayCollection() {
    const container = document.getElementById("collection");
    if (!container) return;

    const search = document.getElementById("collection-search").value.toLowerCase();
    const gameFilter = document.getElementById("game-filter").value;
    const rarityFilter = document.getElementById("rarity-filter").value;
    const sortFilter = document.getElementById("sort-filter").value;

    let owned = Object.entries(collection).map(([key, quantity]) => {
        const [game, name] = key.split("::");

        const character = characters.find(item =>
            item.game === game && item.name === name
        );

        return character ? { ...character, quantity } : null;
    }).filter(Boolean);

    owned = owned.filter(character => {
        const matchesSearch = character.name.toLowerCase().includes(search);
        const matchesGame = gameFilter === "all" || character.game === gameFilter;
        const matchesRarity = rarityFilter === "all" || character.rarity === rarityFilter;

        return matchesSearch && matchesGame && matchesRarity;
    });

    if (sortFilter === "name") {
        owned.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortFilter === "rarity") {
        owned.sort((a, b) =>
            RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity)
        );
    }

    if (sortFilter === "quantity") {
        owned.sort((a, b) => b.quantity - a.quantity);
    }

    container.innerHTML = "";

    if (!owned.length) {
        container.textContent = "Aucune carte trouvée.";
    }

    owned.forEach(character => {
        container.appendChild(createSmallCard(character, character.quantity));
    });

    const total = Object.values(collection).reduce((sum, quantity) => sum + quantity, 0);

    document.getElementById("collection-count").textContent =
        `${total} cartes`;

    document.getElementById("collection-unique").textContent =
        `${Object.keys(collection).length} personnages`;
}

// ==========================================
// NAVIGATION
// ==========================================

document.querySelectorAll(".nav-button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".nav-button").forEach(item =>
            item.classList.remove("active")
        );

        document.querySelectorAll(".app-page").forEach(page =>
            page.classList.remove("active")
        );

        button.classList.add("active");

        const target = document.getElementById(button.dataset.page);
        if (target) target.classList.add("active");

        if (button.dataset.page === "collection-page") {
            displayCollection();
        }
    });
});

// ==========================================
// EVENEMENTS
// ==========================================

boosterButton.addEventListener("click", openBooster);
nextButton.addEventListener("click", nextCard);
restartButton.addEventListener("click", openBooster);

document.getElementById("collection-search")
    .addEventListener("input", displayCollection);

document.getElementById("game-filter")
    .addEventListener("change", displayCollection);

document.getElementById("rarity-filter")
    .addEventListener("change", displayCollection);

document.getElementById("sort-filter")
    .addEventListener("change", displayCollection);

// ==========================================
// DEMARRAGE
// ==========================================

populateGameFilter();
displayCollection();
