
const CARDS_PER_BOOSTER = 5;

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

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

// Sauvegarde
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

// Tirage aléatoire selon les probabilités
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

// Ouvrir un booster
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

    boosterSection?.classList.add("hidden");
    finishedSection?.classList.add("hidden");
    revealContainer?.classList.remove("hidden");

    displayCollection();
    showCard();
}

// Afficher une carte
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

// Carte suivante
function nextCard() {
    if (currentCardIndex < currentBooster.length - 1) {
        currentCardIndex++;
        showCard();
    } else {
        finishBooster();
    }
}

// Fin du booster
function finishBooster() {
    revealContainer.classList.add("hidden");
    finishedSection.classList.remove("hidden");
    displayBoosterResults();
}

// Création d'une mini-carte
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

// Résultats du booster
function displayBoosterResults() {
    const results = $("booster-results");

    results.replaceChildren();

    currentBooster.forEach(character => {
        results.append(makeMiniCard(character));
    });
}

// Collection, recherche et filtres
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

// Navigation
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

// Gestion des boutons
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

    if (button.matches("[data-page]")) {
        event.preventDefault();
        showPage(button.dataset.page);
    }
});

// Recherche et filtres
["collection-search", "game-filter", "rarity-filter", "sort-filter"]
    .forEach(id => {
        $(id)?.addEventListener("input", displayCollection);
        $(id)?.addEventListener("change", displayCollection);
    });

// Évite les soumissions de formulaire accidentelles
document.querySelectorAll("button").forEach(button => {
    button.type = "button";
});

// Initialisation
displayCollection();

console.log(
    `ZUBRA prêt : ${characters.length} personnages chargés.`
);
