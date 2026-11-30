
"use strict";

// ==========================================
// CONFIGURATION
// ==========================================

const CARDS_PER_BOOSTER = 5;
const STORAGE_KEY = "zubraCollection";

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
        "Master Chief", "Geralt", "Ghoul Trooper", "Travis Scott",
        "Galaxy", "Ikonik", "Skull Trooper", "Aerial Assault Trooper",
        "The Reaper", "Sparkle Specialist", "Elite Agent", "Dark Voyager"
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
        "Seraph", "Battery", "Outrider", "Reaper", "Ruin"
    ],
    "Minecraft": [
        "Steve", "Alex", "Herobrine", "Enderman",
        "Creeper", "Zombie", "Skeleton", "Spider",
        "Ender Dragon", "Wither", "Villager", "Iron Golem",
        "Warden", "Piglin", "Hoglin", "Blaze",
        "Ghast", "Slime", "Magma Cube", "Shulker",
        "Evoker", "Vindicator", "Witch", "Drowned", "Phantom"
    ],
    "Dragon Ball": [
        "Goku", "Vegeta", "Gohan", "Piccolo", "Trunks",
        "Goten", "Future Trunks", "Bulma", "Krillin",
        "Yamcha", "Tenshinhan", "Chiaotzu", "Master Roshi",
        "Frieza", "Cell", "Majin Buu", "Kid Buu",
        "Beerus", "Whis", "Broly", "Bardock", "Raditz",
        "Nappa", "Gogeta", "Vegito", "Jiren", "Hit",
        "Zamasu", "Goku Black", "Android 17", "Android 18",
        "Android 16", "Perfect Cell", "Dabura", "Cooler",
        "Janemba", "Pan", "Videl", "Kefla", "Caulifla"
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

// ==========================================
// IMAGES MANUELLES
// ==========================================

const FALLBACK_IMAGE =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="500" height="700">
            <rect width="100%" height="100%" fill="#171717"/>
            <text x="50%" y="46%" text-anchor="middle"
                fill="#d6a52d" font-size="35" font-family="Arial">ZUBRA</text>
            <text x="50%" y="55%" text-anchor="middle"
                fill="#888" font-size="18" font-family="Arial">Image à ajouter</text>
        </svg>
    `);

const CHARACTER_IMAGES = {
    // Exemple :
    // "gta-v-franklin": "images/franklin.jpg",
    // "gta-v-michael": "images/michael.jpg",
    // "gta-v-trevor": "images/trevor.jpg"
};

function getCharacterImage(character) {
    return CHARACTER_IMAGES[character.id] || FALLBACK_IMAGE;
}

function displayCharacterImage(image, character) {
    if (!image || !character) return;

    image.src = getCharacterImage(character);
    image.alt = character.name;

    image.onerror = function () {
        image.onerror = null;
        image.src = FALLBACK_IMAGE;
    };
}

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
// RARETÉS FIXES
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
            const id = `${slugify(game)}-${slugify(name)}`;

            characters.push({
                id,
                name,
                game,
                rarity: raritySequence[globalIndex % raritySequence.length]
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

    filter.innerHTML = '<option value="all">Tous les univers</option>';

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
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        collection = saved && typeof saved === "object" ? saved : {};
    } catch (error) {
        console.error("Erreur de sauvegarde :", error);
        collection = {};
    }

    const validCollection = {};

    Object.values(collection).forEach(savedCard => {
        if (!savedCard || !savedCard.id) return;

        const character = characters.find(item => item.id === savedCard.id);
        if (!character) return;

        const quantity = Math.max(0, Number(savedCard.quantity) || 0);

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
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch (error) {
        console.error("Impossible de sauvegarder :", error);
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
// TIRAGE
// ==========================================

function getRandomRarity() {
    const random = Math.random() * 100;
    let total = 0;

    for (const [rarity, probability] of Object.entries(DROP_RATES)) {
        total += probability;
        if (random < total) return rarity;
    }

    return "Common";
}

function drawCharacter() {
    if (!characters.length) return null;

    const rarity = getRandomRarity();

    let available = characters.filter(character => character.rarity === rarity);

    if (!available.length) available = characters;

    return available[Math.floor(Math.random() * available.length)];
}

// ==========================================
// BOOSTER
// ==========================================

function createBooster() {
    if (!characters.length) {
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

    document.getElementById("booster-section").classList.add("hidden");
    document.getElementById("reveal-container").classList.remove("hidden");
    document.getElementById("finished").classList.add("hidden");

    displayCurrentCard();
}

// ==========================================
// AFFICHAGE CARTE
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

    displayCharacterImage(image, character);

    if (name) name.textContent = character.name;
    if (game) game.textContent = character.game;

    if (rarity) {
        rarity.textContent = character.rarity.toUpperCase();
        rarity.className = `rarity-${character.rarity.toLowerCase()}`;
    }

    if (counter) {
        counter.textContent = `Carte ${currentCardIndex + 1} / ${currentBooster.length}`;
    }

    if (card) {
        card.classList.remove("flipped");
        requestAnimationFrame(() => card.classList.add("flipped"));
    }
}

function nextCard() {
    currentCardIndex++;

    if (currentCardIndex >= currentBooster.length) {
        finishBooster();
        return;
    }

    displayCurrentCard();
}

// ==========================================
// FIN BOOSTER
// ==========================================

function finishBooster() {
    document.getElementById("reveal-container").classList.add("hidden");
    document.getElementById("finished").classList.remove("hidden");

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
        rarity.className = `rarity-label rarity-${character.rarity.toLowerCase()}`;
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
        button.classList.toggle("active", button.dataset.page === pageId);
    });

    if (pageId === "collection-page") {
        displayCollection();
    }
}

function goHome() {
    document.getElementById("finished").classList.add("hidden");
    document.getElementById("reveal-container").classList.add("hidden");
    document.getElementById("booster-section").classList.remove("hidden");

    showPage("home-page");
}

// ==========================================
// COLLECTION
// ==========================================

function displayCollection() {
    const container = document.getElementById("collection");
    if (!container) return;

    container.innerHTML = "";

    const search = (document.getElementById("collection-search")?.value || "").toLowerCase().trim();
    const gameFilter = document.getElementById("game-filter")?.value || "all";
    const rarityFilter = document.getElementById("rarity-filter")?.value || "all";
    const sortFilter = document.getElementById("sort-filter")?.value || "name";

    let ownedCharacters = Object.values(collection).filter(character => {
        const matchesSearch =
            character.name.toLowerCase().includes(search) ||
            character.game.toLowerCase().includes(search);

        const matchesGame = gameFilter === "all" || character.game === gameFilter;
        const matchesRarity = rarityFilter === "all" || character.rarity === rarityFilter;

        return matchesSearch && matchesGame && matchesRarity;
    });

    if (sortFilter === "name") {
        ownedCharacters.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortFilter === "rarity") {
        const order = ["Mythic", "Legendary", "Epic", "Rare", "Uncommon", "Common"];
        ownedCharacters.sort((a, b) => order.indexOf(a.rarity) - order.indexOf(b.rarity));
    }

    if (sortFilter === "quantity") {
        ownedCharacters.sort((a, b) => b.quantity - a.quantity);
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
        rarity.className = `rarity-label rarity-${character.rarity.toLowerCase()}`;
        rarity.textContent = character.rarity.toUpperCase();

        const quantity = document.createElement("p");
        quantity.className = "quantity";
        quantity.textContent = `Possédée : ${character.quantity}`;

        card.append(image, title, game, rarity, quantity);
        container.appendChild(card);
    });

    const emptyMessage = document.getElementById("empty-collection");

    if (emptyMessage) {
        emptyMessage.style.display = ownedCharacters.length === 0 ? "block" : "none";

        emptyMessage.textContent =
            Object.keys(collection).length > 0
                ? "Aucun personnage ne correspond à ta recherche."
                : "Tu n'as pas encore de cartes. Ouvre ton premier booster !";
    }

    const uniqueCount = Object.keys(collection).length;
    const totalCount = Object.values(collection).reduce(
        (total, character) => total + character.quantity,
        0
    );

    document.getElementById("collection-count").textContent = `${totalCount} cartes`;
    document.getElementById("collection-unique").textContent =
        `${uniqueCount} / ${characters.length} personnages`;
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
    document.addEventListener("click", event => {
        const target = event.target;

        if (!(target instanceof Element)) return;

        const navButton = target.closest(".nav-button");

        if (navButton) {
            showPage(navButton.dataset.page);
            return;
        }

        if (target.closest("#open-booster") || target.closest(".booster")) {
            createBooster();
            return;
        }

        if (target.closest("#next-card")) {
            nextCard();
            return;
        }

        if (
            target.closest("#card") &&
            !document.getElementById("reveal-container").classList.contains("hidden")
        ) {
            nextCard();
            return;
        }

        if (target.closest("#restart")) {
            createBooster();
            return;
        }

        if (target.closest("#back-home")) {
            goHome();
        }
    });
}

// ==========================================
// DÉMARRAGE
// ==========================================

function startZubra() {
    try {
        initializeCharacters();
        initializeGameFilter();
        loadCollection();
        initializeFilters();
        initializeButtons();
        displayCollection();

        const status = document.getElementById("app-status");

        if (status) {
            status.textContent = `ZUBRA prêt — ${characters.length} personnages chargés`;
        }

        console.log("ZUBRA est prêt !");
        console.log("Personnages :", characters.length);
        console.log("Univers :", Object.keys(characterLists).length);

    } catch (error) {
        console.error("Erreur au démarrage de ZUBRA :", error);

        const status = document.getElementById("app-status");

        if (status) {
            status.textContent = "Erreur de chargement : consulte app.js";
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startZubra, { once: true });
} else {
    startZubra();
}
