
"use strict";

// ==========================================
// CONFIGURATION
// ==========================================

const CARDS_PER_BOOSTER = 5;
const STORAGE_KEY = "zubraCollection";
const IMAGE_CACHE_KEY = "zubraImageCacheV2";

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

// ==========================================
// PERSONNAGES
// ==========================================

const characterLists = {
    "GTA V": [
        "Franklin", "Michael", "Trevor", "Lamar", "Lester",
        "Amanda", "Jimmy", "Tracey", "Ron", "Wade",
        "Floyd", "Dave Norton", "Steve Haines", "Devin Weston",
        "Simeon", "Gerald", "Stretch", "Tanisha", "Chop",
        "Dr Friedlander", "Maude", "Packie", "Taliana",
        "Karim", "Eddie Toh", "Chef", "Gustavo Mota",
        "Darnell", "Hao", "Yusuf Amir", "Niko Bellic",
        "Roman Bellic", "Luis Lopez", "Tony Prince",
        "Johnny Klebitz", "Ashley Butler", "Molly Schultz",
        "Martin Madrazo", "Patricia Madrazo", "Fabien"
    ],

    "Fortnite": [
        "Jonesy", "Peely", "Fishstick", "Midas", "Meowscles",
        "Skye", "Drift", "Raven", "Cuddle Team Leader",
        "The Foundation", "The Visitor", "The Scientist",
        "The Paradigm", "Agent Jones", "Guff", "Lynx",
        "Black Knight", "Omega", "Catalyst", "Renegade Raider",
        "Darth Vader", "Spider-Man", "Iron Man", "Thor",
        "Wolverine", "Deadpool", "Lara Croft", "Kratos",
        "Master Chief", "Geralt", "Goku", "Vegeta",
        "Naruto", "Sasuke", "Itachi", "Eren Yeager",
        "Levi Ackerman", "Jinx", "Vi", "Aang"
    ],

    "Call of Duty": [
        "Captain Price", "Soap MacTavish", "Ghost", "Gaz",
        "Alex Mason", "Frank Woods", "Jason Hudson",
        "David Mason", "Raul Menendez", "Viktor Reznov",
        "Adler", "Farah Karim", "Alex Keller", "Kyle Garrick",
        "Roze", "Mara", "Ghostface", "Nikolai",
        "Richtofen", "Dempsey", "Takeo", "Nikolai Belinski",
        "Samantha Maxis", "Edward Richtofen", "Weaver",
        "Carver", "Misty", "Marlton", "Russman",
        "Seraph", "Battery", "Outrider", "Reaper",
        "Ruin"
    ],

    "Minecraft": [
        "Steve", "Alex", "Herobrine", "Enderman",
        "Creeper", "Zombie", "Skeleton", "Spider",
        "Ender Dragon", "Wither", "Villager", "Iron Golem",
        "Warden", "Piglin", "Hoglin", "Blaze",
        "Ghast", "Slime", "Magma Cube", "Shulker",
        "Evoker", "Vindicator", "Witch", "Drowned",
        "Phantom"
    ],

    "Dragon Ball": [
        "Goku", "Vegeta", "Gohan", "Piccolo", "Trunks",
        "Goten", "Future Trunks", "Bulma", "Krillin",
        "Yamcha", "Tenshinhan", "Chiaotzu", "Master Roshi",
        "Frieza", "Cell", "Majin Buu", "Kid Buu",
        "Beerus", "Whis", "Broly", "Bardock",
        "Raditz", "Nappa", "Gogeta", "Vegito",
        "Jiren", "Hit", "Zamasu", "Goku Black",
        "Android 17", "Android 18", "Android 16",
        "Perfect Cell", "Dabura", "Cooler", "Janemba",
        "Pan", "Videl", "Kefla", "Caulifla"
    ],

    "Pokémon": [
        "Pikachu", "Dracaufeu", "Mewtwo", "Mew", "Évoli",
        "Noctali", "Mentali", "Aquali", "Voltali",
        "Pyroli", "Phyllali", "Givrali", "Nymphali",
        "Bulbizarre", "Herbizarre", "Florizarre",
        "Salamèche", "Reptincel", "Carapuce", "Tortank",
        "Rondoudou", "Ronflex", "Dracolosse", "Lugia",
        "Ho-Oh", "Rayquaza", "Groudon", "Kyogre",
        "Lucario", "Gardevoir", "Gengar", "Absol",
        "Métamorph", "Psykokwak", "Ectoplasma", "Greninja",
        "Amphinobi", "Zoroark", "Arceus", "Dialga",
        "Palkia", "Giratina", "Darkrai", "Carchacrok",
        "Tiplouf", "Tortipouss", "Ouisticram",
        "Mimiqui", "Zacian", "Miraidon"
    ],

    "Brawl Stars": [
        "Shelly", "Colt", "Nita", "Bull", "Jessie",
        "Brock", "Dynamike", "Bo", "Tick", "8-Bit",
        "Emz", "Stu", "Poco", "El Primo", "Rosa",
        "Jacky", "Darryl", "Penny", "Carl", "Gus",
        "Piper", "Pam", "Frank", "Bibi", "Bea",
        "Nani", "Edgar", "Griff", "Grom", "Bonnie",
        "Gale", "Colette", "Belle", "Ash", "Lola"
    ],

    "GTA 6": [
        "Lucia", "Jason", "Cal Hampton", "Boobie Ike",
        "Dre'Quan Priest", "Real Dimez", "Bae-Luxe",
        "Roxy", "Raul Bautista", "Brian Heder",
        "Stefanie", "Leonida Man", "Dirt Bike Rider",
        "Hammer Lady", "Twerking Woman", "Gym Couple",
        "Yacht Party Guest", "Club Guest", "Beach Tourist",
        "Vice City Resident"
    ],

    "Dead Island 2": [
        "Jacob", "Amy", "Dani", "Ryan", "Carla",
        "Bruno", "Sam B", "Ryder White", "Emma Jaunt",
        "Patton", "Andrea", "Dr Reed", "Konradt",
        "Michael Anders", "Tisha"
    ],

    "Persona 5": [
        "Joker", "Ryuji Sakamoto", "Ann Takamaki",
        "Morgana", "Yusuke Kitagawa", "Makoto Niijima",
        "Futaba Sakura", "Haru Okumura", "Goro Akechi",
        "Kasumi Yoshizawa", "Sojiro Sakura", "Igor",
        "Caroline", "Justine", "Lavenza", "Sae Niijima",
        "Mishima", "Hifumi Togo", "Chihaya Mifune",
        "Takemi", "Kawakami", "Ohya", "Shinya Oda",
        "Iwai", "Maruki", "Jose", "Zenkichi Hasegawa",
        "Sophia", "Wolf"
    ],

    "Spider-Man": [
        "Peter Parker", "Miles Morales", "Gwen Stacy",
        "Mary Jane Watson", "Harry Osborn", "Norman Osborn",
        "Otto Octavius", "Venom", "Carnage", "Green Goblin",
        "Doctor Octopus", "Electro", "Sandman", "Vulture",
        "Mysterio", "Kraven", "Black Cat", "Kingpin",
        "Prowler", "Lizard", "Shocker", "Rhino",
        "Scorpion", "Mister Negative", "Silk", "Spider-Man 2099",
        "Spider-Gwen", "Spider-Ham", "Spider-Man Noir",
        "Spider-Punk", "Spider-Woman", "Ben Reilly",
        "Kaine Parker", "Madame Web", "Morbius",
        "Tombstone", "Hammerhead", "Scream", "Anti-Venom"
    ],

    "Uncharted": [
        "Nathan Drake", "Victor Sullivan", "Elena Fisher",
        "Chloe Frazer", "Sam Drake", "Nadine Ross",
        "Rafe Adler", "Harry Flynn", "Charlie Cutter",
        "Eddy Raja", "Katherine Marlowe", "Talbot",
        "Zoran Lazarevic", "Tenzin", "Jeff",
        "Avery", "Hector Alcazar", "Asav",
        "Orca", "Nate's Daughter"
    ],

    "Mario Odyssey": [
        "Mario", "Luigi", "Princess Peach", "Bowser",
        "Cappy", "Tiara", "Toad", "Yoshi",
        "Pauline", "Captain Toad", "Goomba", "Koopa Troopa",
        "Chain Chomp", "Boo", "Shy Guy", "Lakitu",
        "Hammer Bro", "Fire Bro", "Bullet Bill", "Piranha Plant",
        "Cheep Cheep", "Bob-omb", "Pokio", "Jaxi",
        "Tostarenan", "Tostarenan Guard", "Broode",
        "Topper", "Hariet", "Rango", "Spewart",
        "RoboBrood", "Madame Broode", "Bowser's Minion",
        "Dorrie", "Uproot", "Glydon", "Wiggler"
    ]
};

// ==========================================
// VARIABLES
// ==========================================

let characters = [];
let collection = {};
let currentBooster = [];
let currentCardIndex = 0;

let imageCache = {};
let imageRequests = {};

// ==========================================
// OUTILS
// ==========================================

function slugify(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}


// ==========================================
// IMAGES AUTOMATIQUES ZUBRA
// ==========================================

// Image de secours intégrée : aucun fichier à télécharger.
const FALLBACK_IMAGE =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="800">
            <rect width="100%" height="100%" fill="#17120c"/>
            <rect x="20" y="20" width="560" height="760"
                rx="25" fill="none" stroke="#d6a52c" stroke-width="5"/>
            <text x="50%" y="46%" text-anchor="middle"
                fill="#d6a52c" font-size="90" font-weight="bold">Z</text>
            <text x="50%" y="58%" text-anchor="middle"
                fill="#ffffff" font-size="32">ZUBRA</text>
            <text x="50%" y="65%" text-anchor="middle"
                fill="#aaaaaa" font-size="20">IMAGE INDISPONIBLE</text>
        </svg>
    `);

function getImagePath() {
    return FALLBACK_IMAGE;
}

// Chargement du cache
try {
    imageCache =
        JSON.parse(localStorage.getItem(IMAGE_CACHE_KEY)) || {};
} catch (error) {
    imageCache = {};
}

// Recherche d'une image sur Wikipédia
async function findCharacterImage(character) {
    const cached = imageCache[character.id];

    // Cache valide pendant 24 heures
    if (
        cached &&
        typeof cached === "object" &&
        Date.now() - cached.time < 86400000
    ) {
        return cached.url || null;
    }

    if (imageRequests[character.id]) {
        return imageRequests[character.id];
    }

    imageRequests[character.id] = (async () => {
        try {
            const query =
                `"${character.name}" ${character.game}`;

            const params = new URLSearchParams({
                action: "query",
                generator: "search",
                gsrsearch: query,
                gsrnamespace: "0",
                gsrlimit: "10",
                prop: "pageimages",
                piprop: "thumbnail",
                pithumbsize: "600",
                format: "json",
                origin: "*"
            });

            const response = await fetch(
                `https://en.wikipedia.org/w/api.php?${params}`
            );

            if (!response.ok) {
                throw new Error("Erreur API Wikipédia");
            }

            const data = await response.json();

            const pages = Object.values(
                data.query?.pages || {}
            );

            // Cherche une page avec une vraie miniature
            const matchingPage = pages.find(page => {
                const title = page.title.toLowerCase();

                return (
                    page.thumbnail?.source &&
                    title !== character.game.toLowerCase()
                );
            });

            const imageUrl =
                matchingPage?.thumbnail?.source || null;

            // Mémorise le résultat pendant 24 heures
            imageCache[character.id] = {
                url: imageUrl,
                time: Date.now()
            };

            try {
                localStorage.setItem(
                    IMAGE_CACHE_KEY,
                    JSON.stringify(imageCache)
                );
            } catch (error) {
                console.warn("Cache d'images plein :", error);
            }

            return imageUrl;

        } catch (error) {
            console.warn(
                "Recherche image impossible :",
                character.name,
                error
            );

            return null;

        } finally {
            delete imageRequests[character.id];
        }
    })();

    return imageRequests[character.id];
}

// Affichage de l'image
function displayCharacterImage(image, character) {
    if (!image || !character) return;

    const characterId = character.id;

    image.dataset.characterId = characterId;
    image.alt = character.name;
    image.src = FALLBACK_IMAGE;
    image.loading = "lazy";

    image.onerror = function () {
        this.onerror = null;
        this.src = FALLBACK_IMAGE;
    };

    findCharacterImage(character).then(imageUrl => {
        if (
            imageUrl &&
            image.dataset.characterId === characterId
        ) {
            image.src = imageUrl;
        }
    });
}


// ==========================================
// RECHERCHE AUTOMATIQUE DES IMAGES
// ==========================================

try {
    imageCache =
        JSON.parse(localStorage.getItem(IMAGE_CACHE_KEY)) || {};
} catch (error) {
    imageCache = {};
}

async function findCharacterImage(character) {
    if (
        Object.prototype.hasOwnProperty.call(
            imageCache,
            character.id
        )
    ) {
        return imageCache[character.id];
    }

    if (imageRequests[character.id]) {
        return imageRequests[character.id];
    }

    imageRequests[character.id] = (async () => {
        try {
            const query =
                `${character.name} ${character.game} character`;

            const params = new URLSearchParams({
                action: "query",
                generator: "search",
                gsrsearch: query,
                gsrnamespace: "0",
                gsrlimit: "1",
                prop: "pageimages",
                piprop: "thumbnail",
                pithumbsize: "600",
                format: "json",
                origin: "*"
            });

            const response = await fetch(
                `https://en.wikipedia.org/w/api.php?${params}`
            );

            if (!response.ok) {
                throw new Error("Recherche impossible");
            }

            const data = await response.json();

            const pages = Object.values(
                data.query?.pages || {}
            );

            const imageUrl =
                pages[0]?.thumbnail?.source || null;

            imageCache[character.id] = imageUrl;

            try {
                localStorage.setItem(
                    IMAGE_CACHE_KEY,
                    JSON.stringify(imageCache)
                );
            } catch (error) {
                console.warn("Cache d'images plein :", error);
            }

            return imageUrl;

        } catch (error) {
            console.warn(
                "Image introuvable :",
                character.name,
                error
            );

            return null;

        } finally {
            delete imageRequests[character.id];
        }
    })();

    return imageRequests[character.id];
}

function displayCharacterImage(image, character) {
    if (!image || !character) return;

    const characterId = character.id;

    image.dataset.characterId = characterId;
    image.alt = character.name;
    image.src = getImagePath();

    image.onerror = function () {
        this.onerror = null;
        this.src = "images/default.svg";
    };

    findCharacterImage(character).then(imageUrl => {
        if (
            imageUrl &&
            image.dataset.characterId === characterId
        ) {
            image.src = imageUrl;
        }
    });
}

// ==========================================
// RARETÉS FIXES DES PERSONNAGES
// ==========================================

const raritySequence = [];

for (let i = 0; i < 130; i++) raritySequence.push("Common");
for (let i = 0; i < 40; i++) raritySequence.push("Uncommon");
for (let i = 0; i < 18; i++) raritySequence.push("Rare");
for (let i = 0; i < 8; i++) raritySequence.push("Epic");
for (let i = 0; i < 3; i++) raritySequence.push("Legendary");

raritySequence.push("Mythic");

function initializeCharacters() {
    characters = [];

    let globalIndex = 0;

    Object.entries(characterLists).forEach(([game, names]) => {
        names.forEach(name => {
            const rarity =
                raritySequence[globalIndex % raritySequence.length];

            characters.push({
                id: `${slugify(game)}-${slugify(name)}`,
                name,
                game,
                rarity,
                image: getImagePath(name)
            });

            globalIndex++;
        });
    });

    console.log("Personnages chargés :", characters.length);
}

// ==========================================
// FILTRE DES UNIVERS
// ==========================================

function initializeGameFilter() {
    const filter = document.getElementById("game-filter");

    if (!filter) return;

    filter.innerHTML =
        '<option value="all">Tous les univers</option>';

    Object.keys(characterLists).forEach(game => {
        const option = document.createElement("option");

        option.value = game;
        option.textContent = game;

        filter.appendChild(option);
    });
}

// ==========================================
// SAUVEGARDE
// ==========================================

function loadCollection() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        collection =
            saved && typeof saved === "object" ? saved : {};

    } catch (error) {
        console.error("Erreur de sauvegarde :", error);
        collection = {};
    }

    const validCollection = {};

    Object.values(collection).forEach(savedCard => {
        const character = characters.find(
            item => item.id === savedCard.id
        );

        if (!character) return;

        const quantity = Math.max(
            0,
            Number(savedCard.quantity) || 0
        );

        if (quantity > 0) {
            validCollection[character.id] = {
                ...character,
                quantity
            };
        }
    });

    collection = validCollection;

    saveCollection();
}

function saveCollection() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(collection)
        );
    } catch (error) {
        console.error(
            "Impossible de sauvegarder la collection :",
            error
        );
    }
}

function addToCollection(character) {
    if (!character) return;

    if (!collection[character.id]) {
        collection[character.id] = {
            ...character,
            quantity: 0
        };
    }

    collection[character.id].quantity++;

    saveCollection();
}

// ==========================================
// TIRAGE DES RARETÉS
// ==========================================

function getRandomRarity() {
    const random = Math.random() * 100;
    let total = 0;

    for (const [rarity, probability] of Object.entries(DROP_RATES)) {
        total += probability;

        if (random < total) {
            return rarity;
        }
    }

    return "Common";
}

function drawCharacter() {
    if (characters.length === 0) return null;

    const rarity = getRandomRarity();

    let available = characters.filter(
        character => character.rarity === rarity
    );

    if (available.length === 0) {
        available = characters;
    }

    const index = Math.floor(
        Math.random() * available.length
    );

    return available[index];
}

// ==========================================
// OUVERTURE DU BOOSTER
// ==========================================

function createBooster() {
    if (characters.length === 0) {
        alert("Aucun personnage n'est chargé.");
        return;
    }

    currentBooster = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        const character = drawCharacter();

        if (!character) continue;

        currentBooster.push(character);
        addToCollection(character);
    }

    currentCardIndex = 0;

    document.getElementById("booster-section")
        ?.classList.add("hidden");

    document.getElementById("reveal-container")
        ?.classList.remove("hidden");

    document.getElementById("finished")
        ?.classList.add("hidden");

    displayCurrentCard();
}

// ==========================================
// AFFICHAGE D'UNE CARTE
// ==========================================

function displayCurrentCard() {
    const character = currentBooster[currentCardIndex];

    if (!character) return;

    const image = document.getElementById("character-image");
    const name = document.getElementById("character-name");
    const game = document.getElementById("character-game");
    const rarity = document.getElementById("character-rarity");
    const counter = document.getElementById("card-counter");
    const card = document.getElementById("card");

    if (image) {
        displayCharacterImage(image, character);
    }

    if (name) name.textContent = character.name;
    if (game) game.textContent = character.game;

    if (rarity) {
        rarity.textContent = character.rarity.toUpperCase();

        rarity.className =
            `rarity-${character.rarity.toLowerCase()}`;
    }

    if (counter) {
        counter.textContent =
            `Carte ${currentCardIndex + 1} / ${currentBooster.length}`;
    }

    if (card) {
        card.classList.remove("flipped");

        requestAnimationFrame(() => {
            card.classList.add("flipped");
        });
    }
}

// ==========================================
// CARTE SUIVANTE
// ==========================================

function nextCard() {
    currentCardIndex++;

    if (currentCardIndex >= currentBooster.length) {
        finishBooster();
        return;
    }

    displayCurrentCard();
}

// ==========================================
// FIN DU BOOSTER
// ==========================================

function finishBooster() {
    document.getElementById("reveal-container")
        ?.classList.add("hidden");

    document.getElementById("finished")
        ?.classList.remove("hidden");

    const results = document.getElementById("booster-results");

    if (!results) return;

    results.innerHTML = "";

    currentBooster.forEach(character => {
        const item = document.createElement("div");
        item.className = "mini-card";

        const image = document.createElement("img");

        displayCharacterImage(image, character);

        const title = document.createElement("strong");
        title.textContent = character.name;

        const game = document.createElement("p");
        game.textContent = character.game;

        const rarity = document.createElement("span");

        rarity.className =
            `rarity-label rarity-${character.rarity.toLowerCase()}`;

        rarity.textContent = character.rarity.toUpperCase();

        item.append(image, title, game, rarity);

        results.appendChild(item);
    });

    displayCollection();
}

// ==========================================
// NAVIGATION
// ==========================================

function showPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage) return;

    document.querySelectorAll(".app-page").forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    if (pageId === "collection-page") {
        displayCollection();
    }
}

function goHome() {
    document.getElementById("finished")
        ?.classList.add("hidden");

    document.getElementById("reveal-container")
        ?.classList.add("hidden");

    document.getElementById("booster-section")
        ?.classList.remove("hidden");

    showPage("home-page");
}

// ==========================================
// COLLECTION
// ==========================================

function displayCollection() {
    const container = document.getElementById("collection");

    if (!container) return;

    container.innerHTML = "";

    const search = (
        document.getElementById("collection-search")?.value || ""
    ).toLowerCase().trim();

    const gameFilter =
        document.getElementById("game-filter")?.value || "all";

    const rarityFilter =
        document.getElementById("rarity-filter")?.value || "all";

    const sortFilter =
        document.getElementById("sort-filter")?.value || "name";

    let ownedCharacters = Object.values(collection).filter(character => {
        const matchesSearch =
            character.name.toLowerCase().includes(search) ||
            character.game.toLowerCase().includes(search);

        const matchesGame =
            gameFilter === "all" ||
            character.game === gameFilter;

        const matchesRarity =
            rarityFilter === "all" ||
            character.rarity === rarityFilter;

        return matchesSearch && matchesGame && matchesRarity;
    });

    if (sortFilter === "name") {
        ownedCharacters.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (sortFilter === "rarity") {
        const order = [
            "Mythic",
            "Legendary",
            "Epic",
            "Rare",
            "Uncommon",
            "Common"
        ];

        ownedCharacters.sort((a, b) =>
            order.indexOf(a.rarity) - order.indexOf(b.rarity)
        );
    }

    if (sortFilter === "quantity") {
        ownedCharacters.sort((a, b) =>
            b.quantity - a.quantity
        );
    }

    ownedCharacters.forEach(character => {
        const card = document.createElement("div");
        card.className = "mini-card";

        const image = document.createElement("img");

        displayCharacterImage(image, character);

        const title = document.createElement("strong");
        title.textContent = character.name;

        const game = document.createElement("p");
        game.textContent = character.game;

        const rarity = document.createElement("span");

        rarity.className =
            `rarity-label rarity-${character.rarity.toLowerCase()}`;

        rarity.textContent = character.rarity.toUpperCase();

        const quantity = document.createElement("p");
        quantity.className = "quantity";
        quantity.textContent =
            `Possédée : ${character.quantity}`;

        card.append(image, title, game, rarity, quantity);

        container.appendChild(card);
    });

    const emptyMessage =
        document.getElementById("empty-collection");

    if (emptyMessage) {
        emptyMessage.style.display =
            ownedCharacters.length === 0 ? "block" : "none";

        if (
            Object.keys(collection).length > 0 &&
            ownedCharacters.length === 0
        ) {
            emptyMessage.textContent =
                "Aucun personnage ne correspond à ta recherche.";
        } else {
            emptyMessage.textContent =
                "Tu n'as pas encore de cartes. Ouvre ton premier booster !";
        }
    }

    const uniqueCount = Object.keys(collection).length;

    const totalCount = Object.values(collection).reduce(
        (total, character) => total + character.quantity,
        0
    );

    const countElement =
        document.getElementById("collection-count");

    const uniqueElement =
        document.getElementById("collection-unique");

    if (countElement) {
        countElement.textContent = `${totalCount} cartes`;
    }

    if (uniqueElement) {
        uniqueElement.textContent =
            `${uniqueCount} / ${characters.length} personnages`;
    }
}

// ==========================================
// FILTRES
// ==========================================

function initializeFilters() {
    document.getElementById("collection-search")
        ?.addEventListener("input", displayCollection);

    document.getElementById("game-filter")
        ?.addEventListener("change", displayCollection);

    document.getElementById("rarity-filter")
        ?.addEventListener("change", displayCollection);

    document.getElementById("sort-filter")
        ?.addEventListener("change", displayCollection);
}

// ==========================================
// BOUTONS
// ==========================================

function initializeButtons() {
    document.addEventListener("click", function (event) {

        const navButton = event.target.closest(".nav-button");

        if (navButton) {
            showPage(navButton.dataset.page);
            return;
        }

        // Ouvrir le booster
        if (
            event.target.closest("#open-booster") ||
            event.target.closest(".booster")
        ) {
            if (
                document.getElementById("booster-section")
                    ?.classList.contains("hidden")
            ) {
                return;
            }

            createBooster();
            return;
        }

        // Cliquer sur la carte pour passer à la suivante
        if (
            event.target.closest("#card") &&
            !document.getElementById("reveal-container")
                ?.classList.contains("hidden")
        ) {
            nextCard();
            return;
        }

        // Bouton carte suivante
        if (event.target.closest("#next-card")) {
            nextCard();
            return;
        }

        // Recommencer
        if (event.target.closest("#restart")) {
            createBooster();
            return;
        }

        // Retour accueil
        if (event.target.closest("#back-home")) {
            goHome();
        }
    });
}

// ==========================================
// DÉMARRAGE
// ==========================================

function startZubra() {
    initializeCharacters();
    initializeGameFilter();
    loadCollection();
    initializeFilters();
    initializeButtons();
    displayCollection();

    const status = document.getElementById("app-status");

    if (status) {
        status.textContent =
            `ZUBRA prêt — ${characters.length} personnages chargés`;
    }

    console.log("ZUBRA est prêt !");
    console.log("Personnages :", characters.length);
    console.log("Univers :", Object.keys(characterLists).length);
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        startZubra,
        { once: true }
    );
} else {
    startZubra();
}
