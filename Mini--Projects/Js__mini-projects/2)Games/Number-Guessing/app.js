// =========== Game values ===========//
let min = 1,
    max = 10
winningNum = generateRandomNumber(min, max),
    guessesLeft = 4;


// =========== UI Elements ===========//
const game = document.querySelector('#game'),
    message = document.querySelector('.message'),
    minNum = document.querySelector('.min-num'),
    maxNum = document.querySelector('.max-num'),
    guessInput = document.querySelector('#guess-input'),
    guessBtn = document.querySelector('#guess-btn');


// Assign UI min & max 
minNum.textContent = min;
maxNum.textContent = max;

guessInput.setAttribute('min', min)
guessInput.setAttribute('max', max)

// =========== Event Listener ===========//
guessBtn.addEventListener('click', () => {
    let guess = parseInt(guessInput.value);

    // Validate
    if (isNaN(guess) || guess < min || guess > max) {
        setMessage(`Please enter a number between ${min} and ${max}`, 'red')
    }

    // Check If Won
    if (guess === winningNum) {
        gameOver(true, `${winningNum} is correct, You Win!`);
    } else {
        guessesLeft -= 1

        if (guessesLeft === 0) {
            gameOver(false, `${winningNum} was the correct number, You Lost.`);
        } else {
            guessInput.style.borderColor = 'red'

            guessInput.value = ''

            setMessage(`${guess} is not correct,you have ${guessesLeft} more tries.`, 'red')
        }
    }
})

// Play Again
game.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('play-again')) {
        window.location.reload()
    }
})


// =========== Functions ===========//
function setMessage(msg, color) {
    message.style.color = color;
    message.textContent = msg;
}

function gameOver(won, msg) {
    let color;
    won === true ? color = 'green' : 'red';

    // Disable Input
    guessInput.disabled = true;
    // Change border color
    guessInput.style.borderColor = color;
    // Set Message
    setMessage(msg, color)

    // Play Again
    guessBtn.value = 'Play Again';
    guessBtn.classList.add('play-again')
}

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}