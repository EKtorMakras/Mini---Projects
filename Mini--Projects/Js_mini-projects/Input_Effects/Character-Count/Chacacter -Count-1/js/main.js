const productNameInputElement = document.getElementById("product-name");
const remainingCharsElement = document.getElementById("remaining-chars");
const maxChars = document.getElementById("charcount");

// console.dir(productNameInputElement);
const maxLength = productNameInputElement.maxLength;

maxChars.innerText = `\\ ${maxLength}`;
remainingCharsElement.innerText = maxLength;

function updateRemainingChars(e) {
  const enteredText = e.target.value;
  const enteredTextLength = enteredText.length;

  const remainingChars = maxLength - enteredTextLength;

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
