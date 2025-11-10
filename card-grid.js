const suits = ["hearts", "diamonds", "clubs", "spades"];
const values = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "T",
  "J",
  "Q",
  "K",
];
let selectedCards = []; // Array to hold selected card names

function generateCardGrid(elementId) {
  // Clear the selectedCards array
  selectedCards = [];
  const grid = document.getElementById(elementId);

  if (!grid) {
    console.error(`Element with ID ${elementId} not found.`);
    return;
  }

  let holeCard1 = "";
  let holeCard2 = "";

  // Check if the hole cards are present in the DOM
  if (document.getElementById("hole-card-1")) {
    holeCard1 = document.getElementById("hole-card-1").name;
    holeCard2 = document.getElementById("hole-card-2").name;
  }
  
  suits.forEach((suit) => {
    values.forEach((value) => {
      const cardButton = document.createElement("button");
      const cardImage = document.createElement("img");
      cardImage.src = `playing-cards-master/${suit}_${value}.png`;
      cardImage.alt = `${value} of ${suit}`;
      
      cardButton.id = `${suit}_${value}`;
      if (cardButton.id === holeCard1 || cardButton.id === holeCard2) {
        cardButton.classList.add("selected");
        selectedCards.push(cardButton.id); // Add the card to the selected cards array
      }
      cardButton.appendChild(cardImage);
      cardButton.onclick = () => selectCard(cardButton);
      grid.appendChild(cardButton);
    });
    
  });

  if (flopArray.length !== 0) {
    let flopCard1 = document.getElementById(flopArray[0]);
    let flopCard2 = document.getElementById(flopArray[1]);
    let flopCard3 = document.getElementById(flopArray[2]);

    flopCard1.classList.add("greyed-out")
    flopCard2.classList.add("greyed-out")
    flopCard3.classList.add("greyed-out")
  }
}

const generateHeroPositionsCheckbox = () => {
  const container = document.getElementById("heroPositionsContainer");
  container.innerHTML = ""; // Clear previous inputs

  heroPositions.forEach((position) => {
    const checkbox = document.createElement("input");
    checkbox.type = "radio";
    checkbox.name = "heroPosition";
    checkbox.id = `${position}hero`;
    checkbox.value = position;
    if (position === "BTN") {
      checkbox.checked = true; // Default to BTN
    }

    const label = document.createElement("label");
    label.htmlFor = `${position}hero`;
    label.textContent = position;

    container.appendChild(checkbox);
    container.appendChild(label);

    // Listen for changes in hero selection
    checkbox.addEventListener("change", updateVillainPositions);
  });
};

const generateVillainPositionsCheckbox = () => {
  const container = document.getElementById("villainPositionsContainer");
  container.innerHTML = ""; // Clear previous inputs

  villainPositions.forEach((position) => {
    const checkbox = document.createElement("input");
    checkbox.type = "radio";
    checkbox.name = "villainPosition";
    checkbox.id = `${position}vil`;
    checkbox.value = position;
    checkbox.disabled = true; // Initially disabled until hero is chosen

    if (position === "BB") {
      checkbox.checked = true;
    }

    const label = document.createElement("label");
    label.htmlFor = `${position}vil`;
    label.textContent = position;

    container.appendChild(checkbox);
    container.appendChild(label);
  });

  updateVillainPositions(); // Ensure initial valid selection
};

const updateVillainPositions = () => {
  const heroSelection = document.querySelector(
    'input[name="heroPosition"]:checked'
  ).value;
  const villainRadios = document.querySelectorAll(
    'input[name="villainPosition"]'
  );

  // Define valid villain positions for each hero position
  const validVillainPositions = {
    UTG: ["HJ", "CO", "BTN", "SB", "BB"],
    HJ: ["CO", "BTN", "SB", "BB"],
    CO: ["BTN", "SB", "BB"],
    BTN: ["SB", "BB"],
    SB: ["BB"],
  };
  let firstValidVillain = null;

  villainRadios.forEach((radio) => {
    if (validVillainPositions[heroSelection].includes(radio.value)) {
      radio.disabled = false;
      if (!firstValidVillain) firstValidVillain = radio; // Store the first valid option
    } else {
      radio.disabled = true;
      radio.checked = false; // Uncheck invalid options
    }
  });

  // Ensure a valid villain position is always selected
};

function openPopup() {
  // Check if the popup is already open
  generateCardGrid("cardGrid");
  generateHeroPositionsCheckbox();
  generateVillainPositionsCheckbox();

  document.getElementById("cardPopup").style.display = "block";
}

function closePopup() {
  document.getElementById("cardGrid").innerHTML = ""; // Clear the card grid
  document.getElementById("heroPositionsContainer").innerHTML = ""; // Clear the hero positions
  document.getElementById("cardPopup").style.display = "none"; // Hide the popup
}

const selectCard = (card) => {
  if (selectedCards.includes(card.id)) {
    // Deselect the card if it's already selected
    card.classList.remove("selected");
    selectedCards = selectedCards.filter((c) => c !== card.id);
  } else if (selectedCards.length < 2) {
    // Select the card if less than two cards are selected
    card.classList.add("selected");
    selectedCards.push(card.id);
  } else {
    // Replace the first selected card if two cards are already selected
    console.log("Replacing first selected card...");
    const firstCardId = selectedCards.shift();
    const firstCard = document.getElementById(firstCardId);
    if (firstCard) {
      firstCard.classList.remove("selected");
    }
    card.classList.add("selected");
    selectedCards.push(card.id);
  }
};

document
  .getElementById("chooseCards")
  .addEventListener("click", () => openPopup("cardPopup"));
  document.getElementById("choose-flop").addEventListener("click", () => {
    window.alert("how on earth do i make this button work?");
  });
