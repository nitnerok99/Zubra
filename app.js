
const CARDS_PER_BOOSTER = 5;

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

/*
IMPORTANT :
Remets ici ton characterLists COMPLET avec tes 428 personnages.
Ne laisse pas cette variable vide.
*/

const characterLists = {
    // COLLE ICI TON ANCIENNE LISTE COMPLETE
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

// CHARGEMENT DES PERSONNAGES
function loadCharacters() {
    characters = [];

    for (const [game, list] of Object.entries(characterLists)) {
        if (typeof list !== "string") continue;

        list.split(";")
            .map(x => x.trim())
            .filter(Boolean)
            .forEach(entry => {
                const separator = entry.indexOf(":");
                if (separator === -1) return;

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
}

// SAUVEGARDE
function loadCollection() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );

        if (saved && typeof saved === "object" && !Array.isArray(saved)) {
            collection = saved;
        }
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

// TIRAGE D'UNE CARTE
function pickCharacter() {
    const available = Object.entries(DROP_RATES)
        .filter(([rarity]) =>
            characters.some(c => c.rarity === rarity)
        );

    if (!available.length) return null;

    const total = available.reduce((sum, item) => sum + item[1], 0);
    let roll = Math.random() * total;
    let rarity = available[available.length - 1][0];

    for (const [name, weight] of available) {
        roll -= weight;

        if (roll < 0) {
            rarity = name;
            break;
        }
    }

    const pool = characters.filter(c => c.rarity === rarity);

    return pool[Math.floor(Math.random() * pool.length)] || null;
}

// OUVERTURE DU BOOSTER
function openBooster() {
    if (!characters.length) {
        alert("Aucun personnage chargé. Vérifie ta liste characterLists dans app.js.");
        return;
    }

    currentBooster = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        const character = pickCharacter();
        if (character) currentBooster.push(character);
    }

    if (!currentBooster.length) {
        alert("Impossible de créer le booster.");
        return;
    }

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

// AFFICHER UNE CARTE
function showCard() {
    const character = currentBooster[currentCardIndex];
    if (!character) return;

    const card = $("card");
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

    card.className = `card rarity-${character.rarity.toLowerCase()}`;

    requestAnimationFrame(() => {
        card.classList.add("flipped");
    });

    $("next-card").textContent =
        currentCardIndex === currentBooster.length - 1
            ? "TERMINER"
            : "CARTE SUIVANTE";
}

// CARTE SUIVANTE
function nextCard() {
    if (currentCardIndex < currentBooster.length - 1) {
        currentCardIndex++;
        showCard();
    } else {
        finishBooster();
    }
}

// FIN DU BOOSTER
function finishBooster() {
    $("reveal-container").classList.add("hidden");
    $("finished").classList.remove("hidden");

    displayBoosterResults();
}

// RETOUR À L'ACCUEIL
function backHome() {
    currentBooster = [];
    currentCardIndex = 0;

    $("finished").classList.add("hidden");
    $("reveal-container").classList.add("hidden");
    $("booster-section").classList.remove("hidden");

    $("card").classList.remove("flipped");

    showPage("home-page");
}

// MINIATURE DE CARTE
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

// RÉSULTATS DU BOOSTER
function displayBoosterResults() {
    const results = $("booster-results");
    results.replaceChildren();

    currentBooster.forEach(character => {
        results.append(makeMiniCard(character));
    });
}

// COLLECTION
function displayCollection() {
    const container = $("collection");
    if (!container) return;

    const entries = Object.entries(collection)
        .map(([key, quantity]) => {
            const [game, name] = key.split("::");

            const character = characters.find(c =>
                c.game === game && c.name === name
            );

            return character
                ? { character, quantity: Number(quantity) || 0 }
                : null;
        })
        .filter(Boolean);

    const total = entries.reduce((sum, entry) =>
        sum + entry.quantity, 0
    );

    $("collection-count").textContent = `${total} cartes`;
    $("collection-unique").textContent = `${entries.length} personnages`;

    // FILTRE DES UNIVERS
    const gameFilter = $("game-filter");

    if (gameFilter) {
        const selected = gameFilter.value || "all";

        gameFilter.replaceChildren();

        const allOption = document.createElement("option");
        allOption.value = "all";
        allOption.textContent = "Tous les univers";
        gameFilter.append(allOption);

        [...new Set(characters.map(c => c.game))]
            .sort()
            .forEach(game => {
                const option = document.createElement("option");
                option.value = game;
                option.textContent = game;
                gameFilter.append(option);
            });

        gameFilter.value = selected;
    }

    const query = ($("collection-search").value || "")
        .trim()
        .toLocaleLowerCase("fr");

    const game = gameFilter?.value || "all";
    const rarity = $("rarity-filter").value;
    const sort = $("sort-filter").value;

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
        if (sort === "quantity") return b.quantity - a.quantity;

        if (sort === "rarity") {
            return rarityOrder[b.character.rarity] -
                rarityOrder[a.character.rarity];
        }

        return a.character.name.localeCompare(b.character.name, "fr");
    });

    container.replaceChildren();

    if (!filtered.length) {
        container.textContent = entries.length
            ? "Aucune carte ne correspond à ta recherche."
            : "Ta collection est vide. Ouvre un booster !";
        return;
    }

    filtered.forEach(({ character, quantity }) => {
        container.append(makeMiniCard(character, quantity));
    });
}

// NAVIGATION ENTRE LES PAGES
function showPage(targetPage) {
    const page = $(targetPage);

    if (!page || !page.classList.contains("app-page")) return;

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

// GESTION DES BOUTONS ET CLICS
document.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (button) {
        switch (button.id) {
            case "open-booster":
            case "restart":
                openBooster();
                return;

            case "next-card":
                nextCard();
                return;

            case "back-home":
                backHome();
                return;
        }

        if (button.dataset.page) {
            showPage(button.dataset.page);
            return;
        }
    }

    // Cliquer directement sur le booster l'ouvre aussi
    if (event.target.closest("#booster")) {
        openBooster();
    }
});

// FILTRES ET RECHERCHE
["collection-search", "game-filter", "rarity-filter", "sort-filter"]
    .forEach(id => {
        $(id)?.addEventListener("input", displayCollection);
        $(id)?.addEventListener("change", displayCollection);
    });

// DÉMARRAGE DU SITE
document.addEventListener("DOMContentLoaded", () => {
    loadCharacters();
    loadCollection();
    displayCollection();

    console.log(`ZUBRA : ${characters.length} personnages chargés.`);
});
