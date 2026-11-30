
// ==========================================
// ZUBRA - BOOSTER
// 428 personnages / 13 univers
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

// Format : Rareté:Personnage
const characterLists = {
    "GTA": `
Rare:Franklin;Epic:Michael;Legendary:Trevor;Uncommon:Lamar;Rare:Lester;Mythic:CJ;Legendary:Niko Bellic;Legendary:Tommy Vercetti;Epic:Claude;Epic:Big Smoke;Rare:Sweet;Rare:Ryder;Epic:Catalina;Rare:Ken Rosenberg;Epic:Lance Vance;Legendary:Ricardo Diaz;Legendary:Sonny Forelli;Epic:Woozie;Rare:The Truth;Rare:Cesar Vialpando;Uncommon:Kendl Johnson;Uncommon:Denise Robinson;Rare:Roman Bellic;Epic:Little Jacob;Rare:Brucie Kibbutz;Legendary:Dimitri Rascalov;Epic:Mikhail Faustin;Legendary:Johnny Klebitz;Legendary:Luis Lopez;Epic:Tony Prince;Rare:Yusuf Amir;Uncommon:Jimmy De Santa;Rare:Amanda De Santa;Uncommon:Tracy De Santa;Rare:Dave Norton;Epic:Steve Haines;Legendary:Devin Weston;Rare:Chop;Uncommon:Wade Hebert;Rare:Ron Jakowski
`,
    "Fortnite": `
Common:Jonesy;Mythic:Midas;Legendary:Goule rose;Epic:Terreur fluo;Legendary:Calamité;Rare:Fishstick;Epic:Peely;Legendary:Raven;Epic:Drift;Legendary:Lynx;Epic:Skye;Mythic:Kratos;Mythic:Spider-Man;Legendary:Iron Man;Mythic:The Foundation;Legendary:The Visitor;Epic:Meowscles;Rare:Kit;Epic:Jules;Rare:Ocean;Rare:Fade;Epic:Menace;Legendary:Agent Peely;Mythic:Omega;Legendary:Carbide;Mythic:Black Knight;Legendary:The Reaper;Legendary:Dire;Mythic:Ragnarok;Epic:Dusk;Legendary:Hybrid;Mythic:Ice King;Legendary:Luxe;Epic:Rox;Rare:Sentinel;Epic:TNTina;Epic:Brutus;Legendary:Chaos Agent;Rare:Mancake;Mythic:The Cube Queen
`,
    "Call of Duty": `
Legendary:Ghost;Legendary:Captain Price;Epic:Soap MacTavish;Rare:Gaz;Rare:Roach;Legendary:Alex Mason;Epic:Frank Woods;Legendary:Viktor Reznov;Epic:David Mason;Mythic:Simon Riley;Legendary:Farah Karim;Mythic:Vladimir Makarov;Epic:John Soap MacTavish;Mythic:Raul Menendez;Rare:Joseph Allen;Epic:Yuri;Epic:Nikolai;Legendary:Samantha Maxis;Mythic:Edward Richtofen;Epic:Tank Dempsey;Epic:Takeo Masaki;Epic:Nikolai Belinski;Legendary:Alex Keller;Epic:Kyle Garrick;Legendary:Alejandro Vargas;Legendary:Valeria Garza;Epic:Phillip Graves;Legendary:Johnathan Irons;Rare:Kevin Sparks;Rare:Daniel Richtofen;Epic:Logan Walker;Rare:Hesh Walker;Epic:Jack Mitchell;Legendary:Arthur Kingsley;Legendary:Polina Petrova
`,
    "Minecraft": `
Common:Steve;Common:Alex;Rare:Enderman;Rare:Creeper;Mythic:Herobrine;Common:Zombie;Uncommon:Squelette;Mythic:Ender Dragon;Legendary:Wither;Legendary:Warden;Uncommon:Piglin;Common:Villager;Epic:Iron Golem;Rare:Ghast;Rare:Blaze;Uncommon:Witch;Uncommon:Drowned;Common:Husk;Rare:Stray;Epic:Phantom;Legendary:Elder Guardian;Uncommon:Endermite;Epic:Shulker;Rare:Snow Golem;Epic:Allay
`,
    "Dragon Ball": `
Legendary:Goku;Legendary:Vegeta;Epic:Gohan;Rare:Piccolo;Epic:Trunks du futur;Mythic:Freezer;Legendary:Cell;Mythic:Majin Buu;Common:Krilin;Mythic:Beerus;Mythic:Broly;Mythic:Gogeta;Mythic:Vegito;Uncommon:Bulma;Rare:Trunks;Rare:Goten;Epic:C-18;Epic:C-17;Uncommon:Yamcha;Rare:Tenshinhan;Legendary:Bardock;Legendary:Whis;Mythic:Zamasu;Legendary:Jiren;Uncommon:Chichi;Rare:Videl;Rare:Pan;Epic:Gotenks;Epic:Raditz;Rare:Nappa;Rare:Dodoria;Epic:Zarbon;Legendary:Cooler;Mythic:Janemba;Legendary:Hit;Legendary:Kefla;Epic:Caulifla;Epic:Kale;Legendary:Toppo;Legendary:Granolah
`,
    "Pokémon": `
Rare:Pikachu;Legendary:Dracaufeu;Mythic:Mewtwo;Mythic:Mew;Uncommon:Évoli;Epic:Lucario;Mythic:Rayquaza;Legendary:Greninja;Rare:Rondoudou;Epic:Tortank;Epic:Florizarre;Rare:Ronflex;Epic:Gengar;Legendary:Dracolosse;Mythic:Arceus;Legendary:Lugia;Legendary:Ho-Oh;Epic:Gardevoir;Common:Carapuce;Common:Salamèche;Common:Bulbizarre;Uncommon:Miaouss;Common:Psykokwak;Legendary:Électhor;Legendary:Artikodin;Legendary:Sulfura;Legendary:Raikou;Legendary:Entei;Legendary:Suicune;Mythic:Celebi;Mythic:Jirachi;Mythic:Deoxys;Mythic:Darkrai;Legendary:Cresselia;Mythic:Dialga;Mythic:Palkia;Mythic:Giratina;Legendary:Zekrom;Legendary:Reshiram;Mythic:Kyurem;Legendary:Xerneas;Legendary:Yveltal;Mythic:Zygarde;Legendary:Solgaleo;Legendary:Lunala;Legendary:Zacian;Legendary:Zamazenta;Mythic:Koraidon;Mythic:Miraidon;Epic:Métalosse
`,
    "Brawl Stars": `
Mythic:Spike;Common:Shelly;Rare:Colt;Uncommon:Nita;Mythic:Leon;Mythic:Crow;Legendary:Sandy;Rare:Dynamike;Uncommon:Bull;Rare:Jessie;Epic:Edgar;Legendary:Mortis;Legendary:Surge;Epic:Colette;Epic:Fang;Mythic:Kit;Mythic:Chester;Legendary:Meg;Rare:Brock;Uncommon:Poco;Rare:Barley;Uncommon:El Primo;Rare:Rosa;Epic:Rico;Epic:Darryl;Epic:Penny;Rare:Carl;Rare:Jacky;Epic:Bea;Mythic:Max;Mythic:Mr. P;Legendary:Amber;Epic:Belle;Mythic:Buzz;Epic:Griff
`,
    "GTA 6": `
Legendary:Lucia;Legendary:Jason;Epic:Cal Hampton;Rare:Boobie Ike;Rare:Dre'Quan Priest;Epic:Real Dimez;Legendary:Raul Bautista;Epic:Brian Heder;Rare:Bae-Luxe;Rare:Roxy;Uncommon:Danny;Uncommon:Vikki;Rare:Dre;Rare:Phil;Epic:Bobby;Rare:Marcus;Epic:Leonida Man;Rare:Javi;Uncommon:Lucia's Mother;Uncommon:Jason's Friend
`,
    "Dead Island 2": `
Rare:Dani;Epic:Jacob;Rare:Amy;Epic:Ryan;Rare:Carla;Epic:Bruno;Legendary:Sam B;Rare:Lola Konradt;Epic:Emma Jaunt;Rare:Patton;Uncommon:Ronnie;Rare:Curtis Sinclair;Rare:Tisha;Epic:Dez;Uncommon:Andrea
`,
    "Persona 5": `
Mythic:Joker;Rare:Morgana;Rare:Ryuji;Epic:Ann;Rare:Yusuke;Legendary:Makoto;Epic:Futaba;Epic:Haru;Legendary:Goro Akechi;Mythic:Kasumi Yoshizawa;Rare:Sojiro Sakura;Legendary:Igor;Epic:Sae Niijima;Rare:Caroline;Rare:Justine;Mythic:Lavenza;Epic:Zenkichi Hasegawa;Epic:Sophia;Legendary:Takuto Maruki;Uncommon:Shiho Suzui;Rare:Hifumi Togo;Rare:Tae Takemi;Rare:Sadayo Kawakami;Uncommon:Ichiko Ohya;Rare:Chihaya Mifune;Rare:Munehisa Iwai;Epic:Toranosuke Yoshida;Legendary:Kunikazu Okumura;Legendary:Masayoshi Shido;Epic:Wakaba Isshiki
`,
    "Spider-Man": `
Legendary:Peter Parker;Legendary:Miles Morales;Mythic:Spider-Gwen;Rare:Mary Jane;Epic:Harry Osborn;Common:Tante May;Mythic:Bouffon Vert;Legendary:Docteur Octopus;Mythic:Venom;Epic:Black Cat;Common:J. Jonah Jameson;Legendary:Kraven;Epic:Electro;Epic:Rhino;Rare:Vautour;Legendary:Sandman;Legendary:Prowler;Mythic:Kingpin;Legendary:Scarlet Spider;Mythic:Spider-Man 2099;Epic:Spider-Man Noir;Rare:Spider-Ham;Epic:Spider-Man India;Epic:Spider-Punk;Legendary:Silk;Mythic:Madame Web;Legendary:Morbius;Mythic:Carnage;Epic:Lizard;Legendary:Mysterio;Rare:Shocker;Epic:Scorpion;Rare:Tombstone;Legendary:Mister Negative;Rare:Hammerhead;Epic:Chameleon;Mythic:Spot;Epic:Wraith;Legendary:Silver Sable;Mythic:Agent Venom
`,
    "Uncharted": `
Legendary:Nathan Drake;Rare:Victor Sullivan;Epic:Chloe Frazer;Legendary:Sam Drake;Epic:Elena Fisher;Epic:Nadine Ross;Legendary:Rafe Adler;Rare:Harry Flynn;Rare:Charlie Cutter;Mythic:Katherine Marlowe;Epic:Talbot;Legendary:Zoran Lazarević;Rare:Eddy Raja;Epic:Gabriel Roman;Rare:Tenzin;Uncommon:Jeff;Rare:Vargas;Legendary:Asav;Epic:Orca;Uncommon:Sam's Friend
`,
    "Mario Odyssey": `
Legendary:Mario;Rare:Cappy;Epic:Peach;Rare:Tiara;Mythic:Bowser;Legendary:Pauline;Epic:Luigi;Common:Toad;Mythic:Yoshi;Legendary:Donkey Kong;Epic:Wario;Epic:Waluigi;Rare:Daisy;Common:Goomba;Uncommon:Koopa;Legendary:Bowser Jr.;Rare:Toadette;Mythic:Rosalina;Mythic:Harmonie;Epic:Diddy Kong;Epic:Dixie Kong;Rare:Cranky Kong;Epic:Funky Kong;Rare:Birdo;Legendary:Kamek;Rare:Kamek Junior;Uncommon:Lakitu;Rare:Boo;Epic:Chain Chomp;Rare:Piranha Plant;Legendary:King Bob-omb;Legendary:King Boo;Epic:Petey Piranha;Rare:Wiggler;Uncommon:Shy Guy;Rare:Dry Bones;Uncommon:Monty Mole;Epic:Hammer Bro
`
};

// ==========================================
// CRÉATION DES PERSONNAGES
// ==========================================

const characters = [];

for (const [game, list] of Object.entries(characterLists)) {
    const entries = list.trim().split(";").map(entry => entry.trim()).filter(Boolean);

    for (const entry of entries) {
        const separator = entry.indexOf(":");
        const rarity = entry.slice(0, separator).trim();
        const name = entry.slice(separator + 1).trim();

        characters.push({
            name,
            game,
            rarity,
            image: `images/${slugify(name)}.jpg`
        });
    }
}

console.log("Personnages chargés :", characters.length);

// ==========================================
// OUTILS
// ==========================================

function slugify(text) {
    return text.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "")
        .trim();
}

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// ==========================================
// TIRAGE DES CARTES
// ==========================================

function pickCharacter() {
    const availableRarities = Object.entries(DROP_RATES)
        .filter(([rarity]) => characters.some(character => character.rarity === rarity));

    const totalWeight = availableRarities.reduce(
        (total, [, weight]) => total + weight, 0
    );

    let random = Math.random() * totalWeight;
    let selectedRarity = null;

    for (const [rarity, weight] of availableRarities) {
        random -= weight;

        if (random <= 0) {
            selectedRarity = rarity;
            break;
        }
    }

    const matchingCharacters = characters.filter(
        character => character.rarity === selectedRarity
    );

    return randomItem(matchingCharacters);
}

// ==========================================
// VARIABLES
// ==========================================

let currentBooster = [];
let currentCardIndex = 0;

let collection = JSON.parse(
    localStorage.getItem("zubraCollection") || "{}"
);

const boosterButton = document.getElementById("open-booster");
const boosterSection = document.getElementById("booster-section");
const revealContainer = document.getElementById("reveal-container");
const finishedSection = document.getElementById("finished");
const nextButton = document.getElementById("next-card");
const restartButton = document.getElementById("restart");

// ==========================================
// OUVRIR UN BOOSTER
// ==========================================

function openBooster() {
    currentBooster = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        currentBooster.push(pickCharacter());
    }

    currentCardIndex = 0;

    boosterSection.classList.add("hidden");
    finishedSection.classList.add("hidden");
    revealContainer.classList.remove("hidden");

    showCard();
}

// ==========================================
// AFFICHER UNE CARTE
// ==========================================

function showCard() {
    const character = currentBooster[currentCardIndex];

    const image = document.getElementById("character-image");
    const name = document.getElementById("character-name");
    const rarity = document.getElementById("character-rarity");
    const counter = document.getElementById("card-counter");
    const card = document.getElementById("card");

    image.src = character.image;

    image.onerror = function () {
        this.onerror = null;
        this.src = "images/default.jpg";
    };

    name.textContent = character.name;
    rarity.textContent = character.rarity;

    counter.textContent =
        `Carte ${currentCardIndex + 1} / ${CARDS_PER_BOOSTER}`;

    rarity.className = "rarity-" + character.rarity.toLowerCase();

    card.className = "card rarity-" + character.rarity.toLowerCase();

    // Ajouter la carte à la collection
    const collectionKey = `${character.game}::${character.name}`;

    collection[collectionKey] =
        (collection[collectionKey] || 0) + 1;

    localStorage.setItem(
        "zubraCollection",
        JSON.stringify(collection)
    );

    displayCollection();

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
    boosterSection.classList.add("hidden");
    finishedSection.classList.remove("hidden");

    displayBoosterResults();
}

// ==========================================
// COLLECTION
// ==========================================

function displayCollection() {
    const collectionElement = document.getElementById("collection");
    const countElement = document.getElementById("collection-count");

    if (!collectionElement) return;

    collectionElement.innerHTML = "";

    const entries = Object.entries(collection);

    const totalCards = entries.reduce(
        (sum, [, quantity]) => sum + Number(quantity || 0), 0
    );

    if (countElement) {
        countElement.textContent =
            `${entries.length} PERSONNAGE${entries.length > 1 ? "S" : ""} • ${totalCards} CARTE${totalCards > 1 ? "S" : ""} AU TOTAL`;
    }

    if (entries.length === 0) {
        collectionElement.textContent = "Ta collection est vide.";
        return;
    }

    entries.forEach(([key, quantity]) => {
        const [game, name] = key.split("::");

        const character = characters.find(
            item => item.game === game && item.name === name
        );

        if (!character) return;

        const item = document.createElement("div");
        item.className = "mini-card";

        const image = document.createElement("img");
        image.src = character.image;
        image.alt = character.name;

        image.onerror = function () {
            this.onerror = null;
            this.src = "images/default.jpg";
        };

        const details = document.createElement("div");

        const characterName = document.createElement("strong");
        characterName.textContent = character.name;

        const gameName = document.createElement("p");
        gameName.textContent = character.game;

        const rarityName = document.createElement("p");
        rarityName.textContent = character.rarity;

        const quantityName = document.createElement("p");
        quantityName.textContent = `Possédé : ${quantity}`;

        details.append(
            characterName,
            gameName,
            rarityName,
            quantityName
        );

        item.append(image, details);
        collectionElement.appendChild(item);
    });
}

// ==========================================
// RÉSULTAT DES 5 CARTES
// ==========================================

function displayBoosterResults() {
    const results = document.getElementById("booster-results");

    if (!results) return;

    results.innerHTML = "";

    currentBooster.forEach(character => {
        const item = document.createElement("div");
        item.className = "mini-card";

        const image = document.createElement("img");
        image.src = character.image;
        image.alt = character.name;

        image.onerror = function () {
            this.onerror = null;
            this.src = "images/default.jpg";
        };

        const name = document.createElement("p");
        name.textContent = character.name;

        const game = document.createElement("small");
        game.textContent = character.game;

        const rarity = document.createElement("small");
        rarity.textContent = character.rarity;

        item.append(image, name, game, rarity);
        results.appendChild(item);
    });
}

// ==========================================
// ÉVÉNEMENTS DES BOUTONS
// ==========================================

boosterButton.addEventListener("click", openBooster);
nextButton.addEventListener("click", nextCard);
restartButton.addEventListener("click", openBooster);

// Afficher la collection au démarrage
displayCollection();

// ==========================================
// NAVIGATION ENTRE LES ONGLETS
// ==========================================

const navButtons = document.querySelectorAll(".nav-button");
const appPages = document.querySelectorAll(".app-page");

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        const targetPage = button.dataset.page;

        appPages.forEach(page => page.classList.remove("active"));
        navButtons.forEach(navButton => navButton.classList.remove("active"));

        document.getElementById(targetPage).classList.add("active");
        button.classList.add("active");

        if (targetPage === "collection-page") {
            displayCollection();
        }
    });
});
