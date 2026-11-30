
const characters = [
    {
        name: "Trevor",
        game: "GTA V",
        rarity: "LEGENDARY",
        image: "images/trevor.jpg"
    },
    {
        name: "Spider-Man",
        game: "Marvel",
        rarity: "EPIC",
        image: "images/spiderman.jpg"
    },
    {
        name: "Mario",
        game: "Mario Odyssey",
        rarity: "RARE",
        image: "images/mario.jpg"
    },
    {
        name: "Arthur Morgan",
        game: "Red Dead Redemption 2",
        rarity: "LEGENDARY",
        image: "images/arthur.jpg"
    },
    {
        name: "Joker",
        game: "Persona 5",
        rarity: "EPIC",
        image: "images/joker.jpg"
    }
];

const CARDS_PER_BOOSTER = 5;

let obtainedCards = [];
let currentIndex = 0;
let opened = false;

const booster = document.getElementById("booster");
const openButton = document.getElementById("open-booster");
const revealContainer = document.getElementById("reveal-container");
const card = document.getElementById("card");
const nextButton = document.getElementById("next-card");
const finished = document.getElementById("finished");

function pickCards() {
    obtainedCards = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        const random = Math.floor(Math.random() * characters.length);

        obtainedCards.push(characters[random]);
    }

    currentIndex = 0;
}

function showCard() {
    const character = obtainedCards[currentIndex];

    card.classList.remove("flipped", "appear");

    document.getElementById("character-image").src = character.image;
    document.getElementById("character-image").alt = character.name;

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

// RÉVÉLATION UNE PAR UNE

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
