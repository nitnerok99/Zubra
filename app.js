
const CARDS_PER_BOOSTER = 5;

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

// CONSERVE ICI TON BLOC characterLists COMPLET ACTUEL
// De GTA jusqu'à Mario Odyssey, sans rien supprimer.

// Création de la liste complète
function slugify(text) {
    return text.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "")
        .trim();
}

const characters = [];

for (const [game, list] of Object.entries(characterLists)) {
    list.trim().split(";").map(x => x.trim()).filter(Boolean).forEach(entry => {
        const separator = entry.indexOf(":");
        if (separator < 0) return;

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

const STORAGE_KEY = "zubraCollection";

let collection = {};
let currentBooster = [];
let currentCardIndex = 0;

try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        collection = saved;
    }
} catch (error) {
    console.warn("Sauvegarde ZUBRA illisible :", error);
}

const $ = id => document.getElementById(id);

const boosterSection = $("booster-section");
const revealContainer = $("reveal-container");
const finishedSection = $("finished");
const nextButton = $("next-card");

function saveCollection() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch (error) {
        console.error("Impossible de sauvegarder la collection :", error);
    }
}

function pickCharacter() {
    const available = Object.entries(DROP_RATES).filter(([rarity]) =>
        characters.some(character => character.rarity === rarity)
    );

    const total = available.reduce((sum, [, weight]) => sum + weight, 0);
    let roll = Math.random() * total;
    let rarity = available[available.length - 1]?.[0];

    for (const [name, weight] of available) {
        roll -= weight;

        if (roll < 0) {
            rarity = name;
            break;
        }
    }

    const pool = characters.filter(character => character.rarity === rarity);

    return pool[Math.floor(Math.random() * pool.length)] || null;
}

function openBooster() {
    currentBooster = Array.from(
        { length: CARDS_PER_BOOSTER },
        pickCharacter
    ).filter(Boolean);

    if (!currentBooster.length) {
        alert("Aucun personnage n'a pu être chargé. Vérifie app.js.");
        return;
    }

    currentBooster.forEach(character => {
        const key = `${character.game}::${character.name}`;
        collection[key] = (Number(collection[key]) || 0) + 1;
    });

    saveCollection();

    currentCardIndex = 0;

    boosterSection.classList.add("hidden");
    finishedSection.classList.add("hidden");
    revealContainer.classList.remove("hidden");

    displayCollection();
    showCard();
}

function showCard() {
    const character = currentBooster[currentCardIndex];

    if (!character) return;

    const card = $("card");
    const image = $("character-image");

    if (image) {
        image.onerror = () => {
            image.onerror = null;
            image.src = "images/default.svg";
        };

        image.src = character.image;
        image.alt = character.name;
    }

    $("character-game").textContent = character.game;
    $("character-name").textContent = character.name;

    const rarity = $("character-rarity");

    rarity.textContent = character.rarity;
    rarity.className = `rarity-${character.rarity.toLowerCase()}`;

    $("card-counter").textContent =
        `Carte ${currentCardIndex + 1} / ${currentBooster.length}`;

    if (card) {
        card.className = `card rarity-${character.rarity.toLowerCase()}`;

        requestAnimationFrame(() => {
            card.classList.add("flipped");
        });
    }

    nextButton.textContent =
        currentCardIndex === currentBooster.length - 1
            ? "TERMINER"
            : "CARTE SUIVANTE";
}

function nextCard() {
    if (currentCardIndex < currentBooster.length - 1) {
        currentCardIndex++;
        showCard();
    } else {
        finishBooster();
    }
}

function finishBooster() {
    revealContainer.classList.add("hidden");
    finishedSection.classList.remove("hidden");
    displayBoosterResults();
}

// NOUVEAU : RETOUR À L'ACCUEIL
function backHome() {
    currentBooster = [];
    currentCardIndex = 0;

    finishedSection.classList.add("hidden");
    revealContainer.classList.add("hidden");
    boosterSection.classList.remove("hidden");

    const card = $("card");
    if (card) card.classList.remove("flipped");

    nextButton.textContent = "CARTE SUIVANTE";

    showPage("home-page");
}

function makeMiniCard(character, quantity = null) {
    const item = document.createElement("article");
    item.className = "mini-card";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = character.name;
    image.loading = "lazy";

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

    const entries = Object.entries(collection).map(([key, quantity]) => {
        const [game, name] = key.split("::");

        const character = characters.find(c =>
            c.game === game && c.name === name
        );

        return character
            ? { character, quantity: Number(quantity) || 0 }
            : null;
    }).filter(Boolean);

    const total = entries.reduce(
        (sum, entry) => sum + entry.quantity,
        0
    );

    $("collection-count").textContent =
        `${total} carte${total > 1 ? "s" : ""}`;

    $("collection-unique").textContent =
        `${entries.length} personnage${entries.length > 1 ? "s" : ""}`;

    const gameFilter = $("game-filter");

    if (gameFilter && gameFilter.options.length <= 1) {
        [...new Set(characters.map(c => c.game))]
            .sort()
            .forEach(game => {
                const option = document.createElement("option");
                option.value = game;
                option.textContent = game;
                gameFilter.append(option);
            });
    }

    const query = ($("collection-search")?.value || "")
        .trim()
        .toLocaleLowerCase("fr");

    const game = gameFilter?.value || "all";
    const rarity = $("rarity-filter")?.value || "all";
    const sort = $("sort-filter")?.value || "name";

    const rarityOrder = {
        Mythic: 6,
        Legendary: 5,
        Epic: 4,
        Rare: 3,
        Uncommon: 2,
        Common: 1
    };

    const filtered = entries.filter(({ character }) =>
        character.name.toLocaleLowerCase("fr").includes(query) &&
        (game === "all" || character.game === game) &&
        (rarity === "all" || character.rarity === rarity)
    );

    filtered.sort((a, b) => {
        if (sort === "quantity") {
            return b.quantity - a.quantity;
        }

        if (sort === "rarity") {
            return rarityOrder[b.character.rarity] -
                rarityOrder[a.character.rarity];
        }

        return a.character.name.localeCompare(
            b.character.name,
            "fr"
        );
    });

    container.replaceChildren();

    if (!filtered.length) {
        container.textContent = entries.length
            ? "Aucune carte ne correspond à ta recherche."
            : "Ta collection est vide. Ouvre un booster pour obtenir tes premières cartes !";

        return;
    }

    filtered.forEach(({ character, quantity }) => {
        container.append(makeMiniCard(character, quantity));
    });
}

function showPage(targetPage) {
    const page = $(targetPage);

    if (!page || !page.classList.contains("app-page")) {
        return;
    }

    document.querySelectorAll(".app-page").forEach(element => {
        element.classList.toggle("active", element === page);
    });

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === targetPage
        );
    });

    if (targetPage === "collection-page") {
        displayCollection();
    }
}

document.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.id === "open-booster" || button.id === "restart") {
        event.preventDefault();
        openBooster();
        return;
    }

    if (button.id === "next-card") {
        event.preventDefault();
        nextCard();
        return;
    }

    // NOUVEAU BOUTON ACCUEIL
    if (button.id === "back-home") {
        event.preventDefault();
        backHome();
        return;
    }

    if (button.matches("[data-page]")) {
        event.preventDefault();
        showPage(button.dataset.page);
    }
});

["collection-search", "game-filter", "rarity-filter", "sort-filter"]
    .forEach(id => {
        $(id)?.addEventListener("input", displayCollection);
        $(id)?.addEventListener("change", displayCollection);
    });

document.querySelectorAll("button").forEach(button => {
    button.type = "button";
});

displayCollection();

console.log(
    `ZUBRA prêt : ${characters.length} personnages chargés.`
);
