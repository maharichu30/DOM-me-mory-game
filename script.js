const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart");

// Card values (pairs)
const cardsArray = ["🍎", "🍌", "🍇", "🍓", "🍎", "🍌", "🍇", "🍓"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

/* Shuffle cards */
function shuffleCards() {
  return cardsArray.sort(() => Math.random() - 0.5);
}

/* Create cards */
function createBoard() {
  document.getElementById("winMessage").classList.remove("show");
  gameBoard.innerHTML = "";
  shuffleCards().forEach((value) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = value;
    card.innerText = "?";

    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

/* Flip card */
function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.innerText = this.dataset.value;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

/* Check match */
function checkMatch() {
  lockBoard = true;

  if (firstCard.dataset.value === secondCard.dataset.value) {
    setTimeout(() => {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      resetTurn();
      checkWin();
    }, 500);
  } else {
    setTimeout(() => {
      firstCard.innerText = "?";
      secondCard.innerText = "?";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

/* Reset turn */
function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

/* Restart game */
restartBtn.addEventListener("click", () => {
  createBoard();
  hideWinMessage();
});

/* win message */
function checkWin() {
  const matchedCards = document.querySelectorAll(".matched");

  if (matchedCards.length === cardsArray.length) {
    setTimeout(() => {
      document.getElementById("winMessage").classList.add("show");
    }, 300);
  }
}

function hideWinMessage() {
  const winBox = document.getElementById("winMessage");
  winBox.classList.remove("show");
}

/* Start game */
createBoard();
