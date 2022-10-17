const keyContainers = document.querySelectorAll('.keys');
let textArea = document.querySelector('textarea');



keyContainers.forEach((key) => {
  key.addEventListener('click', (e) => {

    if (!e.path[0].value) return;

    let keyClicked = e.path[0].value.toLowerCase();

    textArea.value += keyClicked;

  })
});