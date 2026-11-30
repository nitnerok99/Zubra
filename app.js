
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

let obtainedCards = [];
let currentIndex = 0;
let opened = false;

const booster = document.getElementById("booster");
const openButton = document.getElementById("open-booster");
const revealContainer = document.getElementById("reveal-container");
const card = document.getElementById("card");
const nextButton = document.getElementById("next-card");

function pickCards() {
    obtainedCards = [];

    for (let i = 0; i < 5; i++) {
        const random = Math.floor(Math.random() * characters.length);
        obtainedCards.push(characters[random]);
    }
}

openButton.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    openButton.disabled = true;

    pickCards();

    booster.classList.add("opening");

    setTimeout(() => {
        document.getElementById("booster-container").classList.add("hidden");
        openButton.classList.add("hidden");
        revealContainer.classList.remove("hidden");

        showCard();
    }, 1000);
});

function showCard() {
    const character = obtainedCards[currentIndex];

    card.classList.remove("flipped", "appear");

    document.getElementById("character-image").src = character.image;
    document.getElementById("character-name").textContent = character.name;
    document.getElementById("character-rarity").textContent =
        character.rarity + " • " + character.game;

    document.getElementById("card-counter").textContent =
        `CARTE ${currentIndex + 1} / ${obtainedCards.length}`;

    nextButton.textContent = "RÉVÉLER LA CARTE";

    setTimeout(() => {
        card.classList.add("appear");
    }, 50);
}

nextButton.addEventListener("click", () => {
    if (!card.classList.contains("flipped")) {
        card.classList.add("flipped");
        nextButton.textContent = currentIndex === 4
            ? "TERMINER"
            : "CARTE SUIVANTE";
        return;
    }

    currentIndex++;

    if (currentIndex >= obtainedCards.length) {
        finishBooster();
        return;
    }

    showCard();
});

function finishBooster() {
    revealContainer.classList.add("hidden");

    const finished = document.getElementById("finished");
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
