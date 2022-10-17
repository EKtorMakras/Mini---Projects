const WHITE_KEYS = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
const BLACK_KEYS = ['s', 'd', 'f', 'g', 'h'];

const keys = document.querySelectorAll('.key');
const blackKeys = document.querySelectorAll('.key.black');
const whiteKeys = document.querySelectorAll('.key.white');


// Click Event
keys.forEach(key => {
    key.addEventListener('click', () => {
        playNote(key)
    })
});


function playNote(key) {
    const nodeAudio = document.getElementById(key.dataset.note);
console.log('node',nodeAudio);
    nodeAudio.currentTime = 0;
    nodeAudio.play();
    key.classList.add('active');

    nodeAudio.addEventListener('ended', () => {
        key.classList.remove('active')
    })
}


// Keypress events
document.addEventListener('keydown', (e) => {
    const key = e.key;
    const whiteKeyIndex = WHITE_KEYS.indexOf(key)
    const blackKeyIndex = BLACK_KEYS.indexOf(key)


    if (whiteKeyIndex > -1) {
        playNote(whiteKeys[whiteKeyIndex])
    }
    if (blackKeyIndex > -1) {
        playNote(blackKeys[blackKeyIndex])
    }
})