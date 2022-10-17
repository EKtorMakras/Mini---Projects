let productNameInputElement = document.getElementById("product-name");
let remainingCharsElement = document.getElementById("remaining-chars");
let maxChars = document.getElementById("charcount");

// console.dir(productNameInputElement);
let maxLength = productNameInputElement.maxLength;

maxChars.innerText = `\\ ${maxLength}`;
remainingCharsElement.innerText = maxLength;

function updateRemainingChars(e) {
  let enteredText = e.target.value;
  let enteredTextLength = enteredText.length;

  let remainingChars = maxLength - enteredTextLength;

  remainingCharsElement.innerText = remainingChars;

  if (remainingChars === 0) {
    productNameInputElement.classList.add("error");
    remainingCharsElement.classList.add("error");
  } else if (remainingChars <= 10) {
    productNameInputElement.classList.add("warning");
    remainingCharsElement.classList.add("warning");
    productNameInputElement.classList.remove("error");
    remainingCharsElement.classList.remove("error");
  } else {
    productNameInputElement.classList.remove("warning");
    remainingCharsElement.classList.remove("warning");
  }
}

productNameInputElement.addEventListener("input", updateRemainingChars);
