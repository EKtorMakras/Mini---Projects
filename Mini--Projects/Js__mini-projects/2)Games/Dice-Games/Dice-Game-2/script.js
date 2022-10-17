const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

const score0El = document.querySelector('#score--0');
const score1El = document.querySelector('#score--1');
const currentScore0El = document.querySelector('#current--0');
const currentScore1El = document.querySelector('#current--1');
const diceEl = document.querySelector('.dice');


const newGameBtn = document.querySelector('.btn--new');
const rollDiceBtn = document.querySelector('.btn--roll');
const holdScoreBtn = document.querySelector('.btn--hold');


// Starting Conditions
let scores = [0, 0]
let currentScore = 0;
let activePlayer = 0;
let playing = true;


function rollDice() {
    return Math.floor(Math.random() * 6 + 1)
}

function switchPlayer() {
    document.querySelector(`#current--${activePlayer}`).textContent = 0;
    currentScore = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
    player0El.classList.toggle('player--active');
    player1El.classList.toggle('player--active');
}


function init() {
    scores = [0, 0]
    currentScore = 0;
    activePlayer = 0;
    playing = true;

    currentScore0El.textContent = 0;
    currentScore1El.textContent = 0;
    score0El.textContent = 0;
    score1El.textContent = 0;
    diceEl.classList.add('hidden');

    player0El.classList.remove('player--winner');
    player1El.classList.remove('player--winner');
    player0El.classList.add('player--active');
    player1El.classList.remove('player--active');
}

init()


// Event Listeners
rollDiceBtn.addEventListener('click', () => {

    if (playing) {

        let rolledNumber = rollDice()

        diceEl.setAttribute('src', `./dice-${rolledNumber}.png`)
        diceEl.classList.remove('hidden');


        if (rolledNumber !== 1) {
            currentScore += rolledNumber
            document.querySelector(`#current--${activePlayer}`).textContent = currentScore;
        } else {
            switchPlayer()
        }
    }
})


holdScoreBtn.addEventListener('click', () => {

    if (playing) {
        scores[activePlayer] += currentScore;
        document.querySelector(`#score--${activePlayer}`).textContent = scores[activePlayer];

        if (scores[activePlayer] >= 100) {
            let currentPlayer = document.querySelector(`.player--${activePlayer}`);
            currentPlayer.classList.add('player--winner');
            currentPlayer.classList.remove('player--active');
            playing = false;
            diceEl.classList.add('hidden');
        } else {
            switchPlayer();
        }
    }
})



newGameBtn.addEventListener('click', init)