const holeCardsDiv = document.getElementById("hole-cards");
const flopButton = document.getElementById("flop-button");
const turnButton = document.getElementById("turn-button");
const riverButton = document.getElementById("river-button");
const flopCardsDiv = document.getElementById("flop");
const dealButton = document.getElementById("deal-button");
const turnCard = document.getElementById("turn");
const riverCard = document.getElementById("river");

const seats = ["seat-2", "seat-3", "seat-4", "seat-5", "seat-6"];
const heroPositions = ["UTG", "HJ", "CO", "BTN", "SB"];
const villainPositions = ["UTG", "HJ", "CO", "BTN", "SB", "BB"];
const chipBTN = document.getElementById("btn-chip");
let flopArray = [];

const btnRange = [
  "22",
  "33",
  "44",
  "55",
  "66",
  "77",
  "88",
  "99",
  "TT",
  "JJ",
  "QQ",
  "KK",
  "AA",
  "A2s",
  "A3s",
  "A4s",
  "A5s",
  "A6s",
  "A7s",
  "A8s",
  "A9s",
  "ATs",
  "AJs",
  "AQs",
  "AKs",
  "K2s",
  "K3s",
  "K4s",
  "K5s",
  "K6s",
  "K7s",
  "K8s",
  "K9s",
  "KTs",
  "KJs",
  "KQs",
  "Q5s",
  "Q6s",
  "Q7s",
  "Q8s",
  "Q9s",
  "QTs",
  "QJs",
  "J7s",
  "J8s",
  "J9s",
  "JTs",
  "T8s",
  "T9s",
  "97s",
  "98s",
  "86s",
  "87s",
  "76s",
  "65s",
  "54s",
  "43s",
  "A2o",
  "A3o",
  "A4o",
  "A5o",
  "A6o",
  "A7o",
  "A8o",
  "A9o",
  "ATo",
  "AJo",
  "AQo",
  "AKo",
  "K6o",
  "K7o",
  "K8o",
  "K9o",
  "KTo",
  "KJo",
  "KQo",
  "Q7o",
  "Q8o",
  "Q9o",
  "QTo",
  "QJo",
  "J8o",
  "J9o",
  "JTo",
];

let ranges = {
  UTG: [
    "55",
    "66",
    "77",
    "88",
    "99",
    "TT",
    "JJ",
    "QQ",
    "KK",
    "AA",
    "A2s",
    "A3s",
    "A4s",
    "A5s",
    "A6s",
    "A7s",
    "A8s",
    "A9s",
    "ATs",
    "AJs",
    "AQs",
    "AKs",
    "K5s",
    "K6s",
    "K7s",
    "K8s",
    "K9s",
    "KTs",
    "KJs",
    "KQs",
    "Q9s",
    "QTs",
    "QJs",
    "JTs",
    "ATo",
    "AJo",
    "AQo",
    "AKo",
    "KJo",
    "KQo",
  ],
  HJ: [
    "44",
    "55",
    "66",
    "77",
    "88",
    "99",
    "TT",
    "JJ",
    "QQ",
    "KK",
    "AA",
    "A2s",
    "A3s",
    "A4s",
    "A5s",
    "A6s",
    "A7s",
    "A8s",
    "A9s",
    "ATs",
    "AJs",
    "AQs",
    "AKs",
    "K5s",
    "K6s",
    "K7s",
    "K8s",
    "K9s",
    "KTs",
    "KJs",
    "KQs",
    "Q8s",
    "Q9s",
    "QTs",
    "QJs",
    "J9s",
    "JTs",
    "T9s",
    "98s",
    "87s",
    "76s",
    "A9o",
    "ATo",
    "AJo",
    "AQo",
    "AKo",
    "KTo",
    "KJo",
    "KQo",
    "QJo",
  ],
  CO: [
    "22",
    "33",
    "44",
    "55",
    "66",
    "77",
    "88",
    "99",
    "TT",
    "JJ",
    "QQ",
    "KK",
    "AA",
    "A2s",
    "A3s",
    "A4s",
    "A5s",
    "A6s",
    "A7s",
    "A8s",
    "A9s",
    "ATs",
    "AJs",
    "AQs",
    "AKs",
    "K2s",
    "K3s",
    "K4s",
    "K5s",
    "K6s",
    "K7s",
    "K8s",
    "K9s",
    "KTs",
    "KJs",
    "KQs",
    "Q5s",
    "Q6s",
    "Q7s",
    "Q8s",
    "Q9s",
    "QTs",
    "QJs",
    "J8s",
    "J9s",
    "JTs",
    "T8s",
    "T9s",
    "98s",
    "87s",
    "76s",
    "65s",
    "54s",
    "A2o",
    "A3o",
    "A4o",
    "A5o",
    "A6o",
    "A7o",
    "A8o",
    "A9o",
    "ATo",
    "AJo",
    "AQo",
    "AKo",
    "K9o",
    "KTo",
    "KJo",
    "KQo",
    "Q9o",
    "QTo",
    "QJo",
    "J9o",
  ],
  BTN: [
    "22",
    "33",
    "44",
    "55",
    "66",
    "77",
    "88",
    "99",
    "TT",
    "JJ",
    "QQ",
    "KK",
    "AA",
    "A2s",
    "A3s",
    "A4s",
    "A5s",
    "A6s",
    "A7s",
    "A8s",
    "A9s",
    "ATs",
    "AJs",
    "AQs",
    "AKs",
    "K2s",
    "K3s",
    "K4s",
    "K5s",
    "K6s",
    "K7s",
    "K8s",
    "K9s",
    "KTs",
    "KJs",
    "KQs",
    "Q5s",
    "Q6s",
    "Q7s",
    "Q8s",
    "Q9s",
    "QTs",
    "QJs",
    "J7s",
    "J8s",
    "J9s",
    "JTs",
    "T8s",
    "T9s",
    "97s",
    "98s",
    "86s",
    "87s",
    "76s",
    "65s",
    "54s",
    "43s",
    "A2o",
    "A3o",
    "A4o",
    "A5o",
    "A6o",
    "A7o",
    "A8o",
    "A9o",
    "ATo",
    "AJo",
    "AQo",
    "AKo",
    "K6o",
    "K7o",
    "K8o",
    "K9o",
    "KTo",
    "KJo",
    "KQo",
    "Q7o",
    "Q8o",
    "Q9o",
    "QTo",
    "QJo",
    "J8o",
    "J9o",
    "JTo",
  ],
  SB: [
    "22",
    "33",
    "44",
    "55",
    "66",
    "77",
    "88",
    "99",
    "TT",
    "JJ",
    "QQ",
    "KK",
    "AA",
    "A2s",
    "A3s",
    "A4s",
    "A5s",
    "A6s",
    "A7s",
    "A8s",
    "A9s",
    "ATs",
    "AJs",
    "AQs",
    "AKs",
    "K2s",
    "K3s",
    "K4s",
    "K5s",
    "K6s",
    "K7s",
    "K8s",
    "K9s",
    "KTs",
    "KJs",
    "KQs",
    "Q2s",
    "Q3s",
    "Q4s",
    "Q5s",
    "Q6s",
    "Q7s",
    "Q8s",
    "Q9s",
    "QTs",
    "QJs",
    "J3s",
    "J4s",
    "J5s",
    "J6s",
    "J7s",
    "J8s",
    "J9s",
    "JTs",
    "T4s",
    "T5s",
    "T6s",
    "T7s",
    "T8s",
    "T9s",
    "98s",
    "87s",
    "76s",
    "65s",
    "54s",
    "A2o",
    "A3o",
    "A4o",
    "A5o",
    "A6o",
    "A7o",
    "A8o",
    "A9o",
    "ATo",
    "AJo",
    "AQo",
    "AKo",
    "K2o",
    "K3o",
    "K4o",
    "K5o",
    "K6o",
    "K7o",
    "K8o",
    "K9o",
    "KTo",
    "KJo",
    "KQo",
    "Q5o",
    "Q6o",
    "Q7o",
    "Q8o",
    "Q9o",
    "QTo",
    "QJo",
    "J6o",
    "J7o",
    "J8o",
    "J9o",
    "T6o",
    "T7o",
    "T8o",
    "T9o",
    "96o",
    "97o",
    "98o",
    "86o",
    "87o",
    "76o",
    "65o",
  ],
};

let allCards = [
  "diamonds_2.png",
  "diamonds_3.png",
  "diamonds_4.png",
  "diamonds_5.png",
  "diamonds_6.png",
  "diamonds_7.png",
  "diamonds_8.png",
  "diamonds_9.png",
  "diamonds_T.png",
  "diamonds_J.png",
  "diamonds_Q.png",
  "diamonds_K.png",
  "diamonds_A.png",
  "hearts_2.png",
  "hearts_3.png",
  "hearts_4.png",
  "hearts_5.png",
  "hearts_6.png",
  "hearts_7.png",
  "hearts_8.png",
  "hearts_9.png",
  "hearts_T.png",
  "hearts_J.png",
  "hearts_Q.png",
  "hearts_K.png",
  "hearts_A.png",
  "clubs_2.png",
  "clubs_3.png",
  "clubs_4.png",
  "clubs_5.png",
  "clubs_6.png",
  "clubs_7.png",
  "clubs_8.png",
  "clubs_9.png",
  "clubs_T.png",
  "clubs_J.png",
  "clubs_Q.png",
  "clubs_K.png",
  "clubs_A.png",
  "spades_2.png",
  "spades_3.png",
  "spades_4.png",
  "spades_5.png",
  "spades_6.png",
  "spades_7.png",
  "spades_8.png",
  "spades_9.png",
  "spades_T.png",
  "spades_J.png",
  "spades_Q.png",
  "spades_K.png",
  "spades_A.png",
];

let deckAfterFlop = allCards;
let deckAfterTurn;

const trimFileType  = (file) => {
  return file.slice(0, -4);
}

const renderVilCards = (position) => {
  // Get the villain's seat element using the position
  let villainSeat = document.getElementById(position);
  villainSeat.innerHTML = `<div class="hole-cards" id="hole-cards"><img src="./playing-cards-master/redBack.png" alt="Red Back" class="playing-card" /><img src="./playing-cards-master/redBack.png" alt="Red Back" class="playing-card" />`;
};

const renderHeroCards = (card1file, card2file, card1, card2) => {
  holeCardsDiv.innerHTML = `<img
  src="./playing-cards-master/${card1file}"
  alt="Ace of Clubs"
  class="playing-card"
  id="hole-card-1"
  name="${card1}"
  />
  <img
  src="./playing-cards-master/${card2file}"
  alt="Ace of Hearts"
  class="playing-card"
  id="hole-card-2"
  name="${card2}"
  />`;
};

const updateSeatIds = (heroPosition) => {
  const positionOrder = ["UTG", "HJ", "CO", "BTN", "SB", "BB"];
  const heroIndex = positionOrder.indexOf(heroPosition);

  // Rotate positions so heroPosition starts at seat-2
  const rotatedPositions = [
    ...positionOrder.slice(heroIndex),
    ...positionOrder.slice(0, heroIndex),
  ];

  // Adjust rotation to align positions correctly
  const adjustedPositions = rotatedPositions
    .slice(1)
    .concat(rotatedPositions[0]);

  // Ensure BTN is always correctly positioned
  if (heroPosition === "SB") {
    adjustedPositions[4] = "BTN"; // Set BTN to the correct position
  }

  // Update seat IDs
  seats.forEach((seat, index) => {
    const seatElement = document.querySelector(`[original-id="${seat}"]`);
    if (seatElement) {
      seatElement.id = adjustedPositions[index];
    }
  });
};

const randomHand = (ranges, position) => {
  let hand =
    ranges[position][Math.floor(Math.random() * ranges[position].length)];
  return hand;
};

const generateSuits = (hand) => {
  const suits = ["diamonds", "hearts", "clubs", "spades"];

  let suit1 = suits[Math.floor(Math.random() * suits.length)];

  // Select suit2 randomly, ensuring it's different from suit1
  let suit2;
  do {
    suit2 = suits[Math.floor(Math.random() * suits.length)];
  } while (suit1 === suit2);

  if (hand.length == 3 && hand[2] == "s") {
    // If hand is suited, return the same suit for both cards
    return [suit1, suit1];
  } else {
    return [suit1, suit2];
  }
};

const formatCardNames = (suits, hand) => {
  const card1 = `${suits[0]}_${hand[0]}`;
  const card2 = `${suits[1]}_${hand[1]}`;
  return [card1, card2];
};

const clearElementText = (element) => {
  element.innerHTML = "";
};

const clearVillainCards = () => {
  seats.forEach((seat) => {
    let villainSeat = document.querySelector(`[original-id="${seat}"]`);
    clearElementText(villainSeat);
  });
};

// Remove hero's cards from deck
function removeCards(array, item1, item2, item3) {
  return array.filter(
    (item) => item !== item1 && item !== item2 && item !== item3
  );
}

//get a random position
getRandomPosition = (array) => {
  let position = array[Math.floor(Math.random() * array.length)];
  return position;
};

//get a random position for villain
function getVillainPosition(heroPosition) {
  const positionOrder = ["UTG", "HJ", "CO", "BTN", "SB", "BB"];

  // Find index of Hero's position
  const heroIndex = positionOrder.indexOf(heroPosition);

  // Possible villain positions (only after Hero)
  const validVillainPositions = positionOrder.slice(heroIndex + 1);

  // Randomly select a villain position
  return getRandomPosition(validVillainPositions);
}

//position btn
const positionBTN = (position) => {
  chipBTN.classList.replace(chipBTN.classList[1], position);
  console.log(chipBTN.classList);
};

const resetDeck = () => {
  console.log("Resetting deck...");
  allCards = [
    "diamonds_2.png",
    "diamonds_3.png",
    "diamonds_4.png",
    "diamonds_5.png",
    "diamonds_6.png",
    "diamonds_7.png",
    "diamonds_8.png",
    "diamonds_9.png",
    "diamonds_T.png",
    "diamonds_J.png",
    "diamonds_Q.png",
    "diamonds_K.png",
    "diamonds_A.png",
    "hearts_2.png",
    "hearts_3.png",
    "hearts_4.png",
    "hearts_5.png",
    "hearts_6.png",
    "hearts_7.png",
    "hearts_8.png",
    "hearts_9.png",
    "hearts_T.png",
    "hearts_J.png",
    "hearts_Q.png",
    "hearts_K.png",
    "hearts_A.png",
    "clubs_2.png",
    "clubs_3.png",
    "clubs_4.png",
    "clubs_5.png",
    "clubs_6.png",
    "clubs_7.png",
    "clubs_8.png",
    "clubs_9.png",
    "clubs_T.png",
    "clubs_J.png",
    "clubs_Q.png",
    "clubs_K.png",
    "clubs_A.png",
    "spades_2.png",
    "spades_3.png",
    "spades_4.png",
    "spades_5.png",
    "spades_6.png",
    "spades_7.png",
    "spades_8.png",
    "spades_9.png",
    "spades_T.png",
    "spades_J.png",
    "spades_Q.png",
    "spades_K.png",
    "spades_A.png",
  ];

  deckAfterFlop = allCards;
};

const handleDealButtonClick = () => {
  resetDeck();

  //clear villain cards
  clearVillainCards();
  
  //clear runout cards
  clearElementText(turnCard);
  clearElementText(riverCard);
  clearElementText(flopCardsDiv);

  //generate hero's position
  let heroPosition = getRandomPosition(heroPositions);

  updateSeatIds(heroPosition);

  //position button
  positionBTN(heroPosition);

  //generate villains position
  let vilPosition = getVillainPosition(heroPosition);

  //render villain cards
  renderVilCards(vilPosition);

  let generatedHand = randomHand(ranges, heroPosition);

  let suits = generateSuits(generatedHand);

  let cardNames = formatCardNames(suits, generatedHand);

  renderHeroCards(
    `${cardNames[0]}.png`,
    `${cardNames[1]}.png`,
    cardNames[0],
    cardNames[1]
  );

  allCards = removeCards(
    allCards,
    `${cardNames[0]}.png`,
    `${cardNames[1]}.png`
  );
};

const shuffleDeck = (cards) => {
  return cards.sort(() => 0.5 - Math.random());
};

// Function to generate flop cards
const generateFlop = (cards) => {
  flopArray = [];

  if (flopCardsDiv.innerHTML !== "") {
    deckAfterFlop = allCards;
  }

  //clear turn and river cards
  clearElementText(turnCard);
  clearElementText(riverCard);

  deckAfterFlop = shuffleDeck(cards);

  let flop = cards.slice(0, 3);
  
  //add flop cards to flopArray, to be used for graying out flop cards in card select grid.
  for (let i = 0; i < flop.length; i++) {
    flopArray.push(trimFileType(flop[i]))
  };

  console.log(flopArray);

  //remove flop cards from allCards
  deckAfterFlop = removeCards(allCards, flop[0], flop[1], flop[2]);

  flopCardsDiv.innerHTML = `
    <img src="playing-cards-master/${flop[0]}" class="runout-card" />
    <img src="playing-cards-master/${flop[1]}" class="runout-card" />
    <img src="playing-cards-master/${flop[2]}" class="runout-card" />
    `;
};

const generateTurn = (cards) => {
  if (flopCardsDiv.innerHTML === "") {
    alert("Please generate flop cards first.");
    return;
  }

  if (turnCard.innerHTML !== "") {
    deckAfterTurn = cards;
  }

  clearElementText(riverCard);

  cards = shuffleDeck(cards);

  //get turn card
  let turn = cards[0];

  //remove turn card from current deck
  deckAfterTurn = removeCards(deckAfterFlop, turn);

  console.log("Current Deck after turn:", deckAfterTurn);

  turnCard.innerHTML = `
    <img src="playing-cards-master/${turn}" class="runout-card" /> `;
};

const generateRiver = (cards) => {
  if (flopCardsDiv.innerHTML === "") {
    alert("Please generate flop cards first.");
    return;
  }

  if (turnCard.innerHTML === "") {
    alert("Please generate turn card first.");
    return;
  }

  cards = shuffleDeck(cards);

  //get river card
  let river = cards[0];

  riverCard.innerHTML = `
    <img src="playing-cards-master/${river}" class="runout-card" /> `;
}

const applyChosenHand = () => {
  if (document.querySelectorAll(".selected").length < 2) {
    alert("Please select at least 2 cards.");
    return;
  }

  resetDeck();
  //clear runout
  clearElementText(turnCard);
  clearElementText(riverCard);
  clearElementText(flopCardsDiv);

  let hand = [];
  document.querySelectorAll(".selected").forEach((card) => {
    hand.push(card.id);
  });

  renderHeroCards(`${hand[0]}.png`, `${hand[1]}.png`, hand[0], hand[1]);

  //remove selected cards from allCards
  allCards = removeCards(allCards, `${hand[0]}.png`, `${hand[1]}.png`);

  let heroPosition = document.querySelector(
    'input[name="heroPosition"]:checked'
  ).value;

  let villainPosition = document.querySelector(
    'input[name="villainPosition"]:checked'
  ).value;

  positionBTN(heroPosition);

  updateSeatIds(heroPosition);

  clearVillainCards();
  //render villain cards
  renderVilCards(villainPosition);

  closePopup();
};

dealButton.addEventListener("click", handleDealButtonClick);
flopButton.addEventListener("click", () => generateFlop(allCards));
turnButton.addEventListener("click", () => generateTurn(deckAfterFlop));
riverButton.addEventListener("click", () => generateRiver(deckAfterTurn));

