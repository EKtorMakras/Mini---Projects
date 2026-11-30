const cards = document.querySelectorAll(".memory-card");

let cardIsFlipped = false;
let lockBoard = false;
let firstCard = null;
let secondCard = null;

resetBoard();

cards.forEach((card) => {
  card.addEventListener("click", flipCard);
});

// Flip Card
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flip");

  // Getting first and second element
  if (!cardIsFlipped) {
    cardIsFlipped = true;
    firstCard = this;
  } else {
    cardIsFlipped = false;
    secondCard = this;

    checkForMatch();
  }
}

function checkForMatch() {
  const isMatched = firstCard.dataset.name === secondCard.dataset.name;

  isMatched ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
}

function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    lockBoard = false;
  }, 1000);
}

function resetBoard() {
  [cardIsFlipped, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

(function suffle() {
  cards.forEach((card) => {
    const random = Math.floor(Math.random() * cards.length);

    card.style.order = random;
  });
})();
