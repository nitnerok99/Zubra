
const CARDS_PER_BOOSTER = 5;

// PROBABILITÉS DES RARETÉS
const RARITY_CHANCES = {
    COMMON: 65,
    UNCOMMON: 20,
    RARE: 9,
    EPIC: 4,
    LEGENDARY: 1.5,
    MYTHIC: 0.5
};

// COLLECTION ZUBRA
// Format : nom|rareté

const univers = {
    "GTA": [
        "Franklin|RARE",
        "Michael|EPIC",
        "Trevor|LEGENDARY",
        "Lamar|UNCOMMON",
        "Lester|RARE",
        "CJ|MYTHIC",
        "Niko Bellic|LEGENDARY",
        "Tommy Vercetti|LEGENDARY",
        "Claude|EPIC",
        "Big Smoke|EPIC",
        "Sweet|RARE",
        "Ryder|RARE"
    ],

    "Fortnite": [
        "Jonesy|COMMON",
        "Midas|MYTHIC",
        "Goule rose|LEGENDARY",
        "Terreur fluo|EPIC",
        "Calamité|LEGENDARY",
        "Fishstick|RARE",
        "Peely|EPIC",
        "Raven|LEGENDARY",
        "Drift|EPIC",
        "Lynx|LEGENDARY",
        "Skye|EPIC",
        "Kratos|MYTHIC",
        "Spider-Man|MYTHIC",
        "Iron Man|LEGENDARY"
    ],

    "Call of Duty": [
        "Ghost|LEGENDARY",
        "Captain Price|LEGENDARY",
        "Soap MacTavish|EPIC",
        "Gaz|RARE",
        "Roach|RARE",
        "Alex Mason|LEGENDARY",
        "Frank Woods|EPIC",
        "Viktor Reznov|LEGENDARY",
        "David Mason|EPIC",
        "Simon Riley|MYTHIC",
        "John Soap MacTavish|EPIC",
        "Farah Karim|LEGENDARY",
        "Vladimir Makarov|MYTHIC"
    ],

    "Minecraft": [
        "Steve|COMMON",
        "Alex|COMMON",
        "Enderman|RARE",
        "Creeper|RARE",
        "Herobrine|MYTHIC",
        "Zombie|COMMON",
        "Squelette|UNCOMMON",
        "Ender Dragon|MYTHIC",
        "Wither|LEGENDARY",
        "Warden|LEGENDARY",
        "Piglin|UNCOMMON",
        "Villager|COMMON",
        "Iron Golem|EPIC",
        "Ghast|RARE"
    ],

    "Dragon Ball": [
        "Goku|LEGENDARY",
        "Vegeta|LEGENDARY",
        "Gohan|EPIC",
        "Piccolo|RARE",
        "Trunks du futur|EPIC",
        "Freezer|MYTHIC",
        "Cell|LEGENDARY",
        "Majin Buu|MYTHIC",
        "Krilin|COMMON",
        "Beerus|MYTHIC",
        "Broly|MYTHIC",
        "Gogeta|MYTHIC",
        "Vegito|MYTHIC",
        "Bulma|UNCOMMON",
        "Trunks|RARE",
        "Goten|RARE",
        "C-18|EPIC",
        "C-17|EPIC",
        "Yamcha|UNCOMMON",
        "Tenshinhan|RARE",
        "Bardock|LEGENDARY",
        "Whis|LEGENDARY",
        "Zamasu|MYTHIC",
        "Jiren|LEGENDARY"
    ],

    "Pokémon": [
        "Pikachu|RARE",
        "Dracaufeu|LEGENDARY",
        "Mewtwo|MYTHIC",
        "Mew|MYTHIC",
        "Évoli|UNCOMMON",
        "Lucario|EPIC",
        "Rayquaza|MYTHIC",
        "Greninja|LEGENDARY",
        "Rondoudou|RARE",
        "Tortank|EPIC",
        "Florizarre|EPIC",
        "Ronflex|RARE",
        "Gengar|EPIC",
        "Dracolosse|LEGENDARY",
        "Arceus|MYTHIC",
        "Lugia|LEGENDARY",
        "Ho-Oh|LEGENDARY",
        "Gardevoir|EPIC"
    ],

    "Brawl Stars": [
        "Spike|MYTHIC",
        "Shelly|COMMON",
        "Colt|RARE",
        "Nita|UNCOMMON",
        "Leon|MYTHIC",
        "Crow|MYTHIC",
        "Sandy|LEGENDARY",
        "Dynamike|RARE",
        "Bull|UNCOMMON",
        "Jessie|RARE",
        "Edgar|EPIC",
        "Mortis|LEGENDARY",
        "Surge|LEGENDARY",
        "Colette|EPIC",
        "Fang|EPIC",
        "Kit|MYTHIC",
        "Chester|MYTHIC",
        "Meg|LEGENDARY"
    ],

    "GTA 6": [
        "Lucia|LEGENDARY",
        "Jason|LEGENDARY",
        "Cal Hampton|EPIC",
        "Boobie Ike|RARE",
        "Dre'Quan Priest|RARE",
        "Real Dimez|EPIC",
        "Raul Bautista|LEGENDARY",
        "Brian Heder|EPIC"
    ],

    "Dead Island 2": [
        "Dani|RARE",
        "Jacob|EPIC",
        "Amy|RARE",
        "Ryan|EPIC",
        "Carla|RARE",
        "Bruno|EPIC",
        "Sam B|LEGENDARY",
        "Lola Konradt|RARE",
        "Emma Jaunt|EPIC",
        "Patton|RARE"
    ],

    "Persona 5": [
        "Joker|MYTHIC",
        "Morgana|RARE",
        "Ryuji|RARE",
        "Ann|EPIC",
        "Yusuke|RARE",
        "Makoto|LEGENDARY",
        "Futaba|EPIC",
        "Haru|EPIC",
        "Goro Akechi|LEGENDARY",
        "Kasumi Yoshizawa|MYTHIC",
        "Sojiro Sakura|RARE",
        "Igor|LEGENDARY",
        "Sae Niijima|EPIC",
        "Caroline|RARE",
        "Justine|RARE"
    ],

    "Spider-Man": [
        "Peter Parker|LEGENDARY",
        "Miles Morales|LEGENDARY",
        "Spider-Gwen|MYTHIC",
        "Mary Jane|RARE",
        "Harry Osborn|EPIC",
        "Tante May|COMMON",
        "Bouffon Vert|MYTHIC",
        "Docteur Octopus|LEGENDARY",
        "Venom|MYTHIC",
        "Black Cat|EPIC",
        "J. Jonah Jameson|COMMON",
        "Kraven|LEGENDARY",
        "Electro|EPIC",
        "Rhino|EPIC",
        "Vautour|RARE",
        "Sandman|LEGENDARY",
        "Prowler|LEGENDARY",
        "Kingpin|MYTHIC"
    ],

    "Uncharted": [
        "Nathan Drake|LEGENDARY",
        "Victor Sullivan|RARE",
        "Chloe Frazer|EPIC",
        "Sam Drake|LEGENDARY",
        "Elena Fisher|EPIC",
        "Nadine Ross|EPIC",
        "Rafe Adler|LEGENDARY",
        "Harry Flynn|RARE",
        "Charlie Cutter|RARE",
        "Katherine Marlowe|MYTHIC"
    ],

    "Mario Odyssey": [
        "Mario|LEGENDARY",
        "Cappy|RARE",
        "Peach|EPIC",
        "Tiara|RARE",
        "Bowser|MYTHIC",
        "Pauline|LEGENDARY",
        "Luigi|EPIC",
        "Toad|COMMON",
        "Yoshi|MYTHIC",
        "Donkey Kong|LEGENDARY",
        "Wario|EPIC",
        "Waluigi|EPIC",
        "Daisy|RARE",
        "Goomba|COMMON",
        "Koopa|UNCOMMON",
        "Bowser Jr.|LEGENDARY"
    ]
};

// CRÉATION AUTOMATIQUE DES CARTES

function createSlug(name) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

const characters = Object.entries(univers).flatMap(
    ([game, entries]) =>
        entries.map(entry => {
            const [name, rarity] = entry.split("|");

            return {
                name,
                game,
                rarity,
                image: `images/${createSlug(name)}.jpg`
            };
        })
);

console.log("Collection ZUBRA :", characters.length, "personnages");

// TIRAGE PONDÉRÉ PAR RARETÉ

function pickCharacter() {
    const rarityGroups = Object.entries(RARITY_CHANCES);

    const random = Math.random() * 100;
    let total = 0;
    let selectedRarity = "COMMON";

    for (const [rarity, chance] of rarityGroups) {
        total += chance;

        if (random < total) {
            selectedRarity = rarity;
            break;
        }
    }

    const available = characters.filter(
        character => character.rarity === selectedRarity
    );

    return available[
        Math.floor(Math.random() * available.length)
    ];
}

let obtainedCards = [];
let currentIndex = 0;
let opened = false;

const booster = document.getElementById("booster");
const openButton = document.getElementById("open-booster");
const revealContainer = document.getElementById("reveal-container");
const card = document.getElementById("card");
const nextButton = document.getElementById("next-card");
const finished = document.getElementById("finished");

// TIRAGE DE 5 CARTES

function pickCards() {
    obtainedCards = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        obtainedCards.push(pickCharacter());
    }

    currentIndex = 0;
}

// AFFICHAGE D'UNE CARTE

function showCard() {
    const character = obtainedCards[currentIndex];

    card.classList.remove("flipped", "appear");

    const image = document.getElementById("character-image");

    image.src = character.image;
    image.alt = character.name;

    image.onerror = () => {
        image.onerror = null;
        image.src = "images/default.jpg";
    };

    document.getElementById("character-name").textContent =
        character.name;

    document.getElementById("character-rarity").textContent =
        character.rarity + " • " + character.game;

    document.getElementById("card-counter").textContent =
        `CARTE ${currentIndex + 1} / ${CARDS_PER_BOOSTER}`;

    nextButton.textContent = "RÉVÉLER LA CARTE";

    void card.offsetWidth;
    card.classList.add("appear");
}

// OUVERTURE DU BOOSTER

openButton.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    openButton.disabled = true;

    pickCards();

    booster.classList.add("opening");

    setTimeout(() => {
        document.getElementById("booster-section")
            .classList.add("hidden");

        revealContainer.classList.remove("hidden");

        showCard();
    }, 1000);
});

// RÉVÉLATION DES CARTES

nextButton.addEventListener("click", () => {
    if (!card.classList.contains("flipped")) {
        card.classList.add("flipped");

        nextButton.textContent =
            currentIndex === CARDS_PER_BOOSTER - 1
                ? "TERMINER"
                : "CARTE SUIVANTE";

        return;
    }

    currentIndex++;

    if (currentIndex >= CARDS_PER_BOOSTER) {
        finishBooster();
        return;
    }

    showCard();
});

// FIN DU BOOSTER

function finishBooster() {
    revealContainer.classList.add("hidden");
    finished.classList.remove("hidden");

    const collection = document.getElementById("collection");

    collection.innerHTML = "";

    obtainedCards.forEach(character => {
        const item = document.createElement("div");
        item.className = "mini-card";

        const img = document.createElement("img");
        img.src = character.image;
        img.alt = character.name;

        img.onerror = () => {
            img.onerror = null;
            img.src = "images/default.jpg";
        };

        const name = document.createElement("p");
        name.textContent = character.name;

        const rarity = document.createElement("small");
        rarity.textContent = character.rarity;

        item.append(img, name, rarity);
        collection.appendChild(item);
    });
}

// RECOMMENCER

document.getElementById("restart").addEventListener("click", () => {
    opened = false;
    currentIndex = 0;
    obtainedCards = [];

    finished.classList.add("hidden");

    document.getElementById("booster-section")
        .classList.remove("hidden");

    booster.classList.remove("opening");

    openButton.disabled = false;
});
