"use strict";

/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ["USD", "United States dollar"],
  ["EUR", "Euro"],
  ["GBP", "Pound sterling"],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// -------------------------------------- BANKIST APP -------------------------------------- //

// ==================== Data ==================== //
const account1 = {
  owner: "Jonas Schmedtmann",
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: "Jessica Davis",
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: "Steven Thomas Williams",
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: "Sarah Smith",
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector(".welcome");
const labelDate = document.querySelector(".date");
const labelBalance = document.querySelector(".balance__value");
const labelSumIn = document.querySelector(".summary__value--in");
const labelSumOut = document.querySelector(".summary__value--out");
const labelSumInterest = document.querySelector(".summary__value--interest");
const labelTimer = document.querySelector(".timer");

const containerApp = document.querySelector(".app");
const containerMovements = document.querySelector(".movements");

const btnLogin = document.querySelector(".login__btn");
const btnTransfer = document.querySelector(".form__btn--transfer");
const btnLoan = document.querySelector(".form__btn--loan");
const btnClose = document.querySelector(".form__btn--close");
const btnSort = document.querySelector(".btn--sort");

const inputLoginUsername = document.querySelector(".login__input--user");
const inputLoginPin = document.querySelector(".login__input--pin");
const inputTransferTo = document.querySelector(".form__input--to");
const inputTransferAmount = document.querySelector(".form__input--amount");
const inputLoanAmount = document.querySelector(".form__input--loan-amount");
const inputCloseUsername = document.querySelector(".form__input--user");
const inputClosePin = document.querySelector(".form__input--pin");

// ==================== InitApp ==================== //
window.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  createUserName(accounts);
}

// ==================== UI Functions ==================== //
function displayMovements(movements, sort = false) {
  containerMovements.innerHTML = "";

  const movs = sort ? [...movements].sort((a, b) => a - b) : movements;

  movs.forEach((movement, idx) => {
    const type = movement > 0 ? "deposit" : "withdrawal";

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${idx + 1} ${type}</div>
        <div class="movements__value">${movement}€</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML("afterbegin", html);
  });
}

// Total Balance
function calcDisplayBalance(account) {
  const movements = account.movements;

  const balance = movements.reduce((acc, move) => {
    return acc + move;
  }, 0);

  account.balance = balance;

  labelBalance.textContent = `${balance}€`;
}

// Summary
function calcDisplaySummary(account) {
  const movements = account.movements;
  const interestRate = account.interestRate;

  // income
  const incomes = movements
    .filter((mov) => mov > 0)
    .reduce((acc, move) => {
      return acc + move;
    }, 0);

  labelSumIn.textContent = `${incomes}€`;

  // Outcome
  const outcomes = movements
    .filter((mov) => mov < 0)
    .reduce((acc, move) => {
      return acc + move;
    }, 0);

  labelSumOut.textContent = `${Math.abs(outcomes)}€`;

  // Interest
  const interest = movements
    .filter((mov) => mov > 0)
    .map((deposit) => (deposit * interestRate) / 100)
    .filter((deposit) => deposit > 1)
    .reduce((acc, int) => {
      return acc + int;
    }, 0);

  labelSumInterest.textContent = `${interest.toFixed(2)}€`;
}

// Max Value
function getMaxValue(movements) {
  const max = movements.reduce((acc, move) => {
    if (acc > move) return acc;
    else return move;
  }, movements[0]);
  return max;
}

// Update UI
function updateUI(account) {
  // Display Movements
  displayMovements(account.movements);

  // Display Balance
  calcDisplayBalance(account);

  // Display Summary
  calcDisplaySummary(account);
}

// ==================== Login ==================== //
let currentAccount;

btnLogin.addEventListener("click", (evt) => {
  evt.preventDefault();

  const username = inputLoginUsername.value;
  const pin = inputLoginPin.value;

  currentAccount = accounts.find((acc) => acc.username === username);

  if (currentAccount?.pin === Number(pin)) {
    // Display UI and message
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner.split(" ")[0]}`;
    containerApp.style.opacity = 1;

    // Clear Input Fields
    clearLoginInputs();

    // Update UI
    updateUI(currentAccount);
  }
});

// ==================== Transfer ==================== //
btnTransfer.addEventListener("click", (evt) => {
  evt.preventDefault();

  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find((acc) => acc.username === inputTransferTo.value);

  if (
    amount > 0 &&
    amount <= currentAccount.balance &&
    receiverAcc &&
    receiverAcc.username !== currentAccount.username
  ) {
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    updateUI(currentAccount);
    clearTransferInputs();
  } else {
    console.log("invalid transfer");
  }
});

// ==================== Transfer ==================== //
btnLoan.addEventListener("click", (evt) => {
  evt.preventDefault();

  const amount = Number(inputLoanAmount.value);

  const amountIsValid = amount > 0 && currentAccount.movements.some((mov) => mov >= amount * 0.1);

  if (amountIsValid) {
    // Add movement
    currentAccount.movements.push(amount);

    // Update UI
    updateUI(currentAccount);

    // Clear Input
    clearLoanInput();
  } else {
    console.log(
      "Sorry, your account does not include a deposit that is equal or greater than at least 10% of the loan amount you requested."
    );
  }
});

// ==================== Delete Acc ==================== //
btnClose.addEventListener("click", (evt) => {
  evt.preventDefault();

  const enteredUsername = inputCloseUsername.value;
  const enteredPin = Number(inputClosePin.value);

  if (enteredUsername === currentAccount.username && enteredPin === currentAccount.pin) {
    const index = accounts.findIndex((account) => account.username === enteredUsername);

    // Delete Account
    accounts.splice(index, 1);

    // Hide UI
    containerApp.style.opacity = 0;

    // Clear Inputs
    clearDeleteInputs();
  } else {
    console.log("The credentials are invalid");
  }
});

// ==================== Sorting ==================== //
let sorted = false;

btnSort.addEventListener("click", (evt) => {
  evt.preventDefault();

  displayMovements(currentAccount.movements, !sorted);

  sorted = !sorted;
});

// ==================== Utilities ==================== //
function createUserName(accs) {
  accs.forEach((acc) => {
    acc.username = acc.owner
      .toLowerCase()
      .split(" ")
      .map((name) => name[0])
      .join("");
  });
}

function clearLoginInputs() {
  inputLoginUsername.value = inputLoginPin.value = "";
  inputLoginPin.blur();
}

function clearTransferInputs() {
  inputTransferAmount.value = "";
  inputTransferTo.value = "";
  inputTransferAmount.blur();
}

function clearLoanInput() {
  inputLoanAmount.value = "";
  inputLoanAmount.blur();
}

function clearDeleteInputs() {
  inputCloseUsername.value = "";
  inputClosePin.value = "";
  inputClosePin.blur();
}

/////////////////////////////////////////////////
/////////////////////////////////////////////////

const eurToUsd = 1.1;

const movementsUsd = movements.map((movement) => {
  return movement * eurToUsd;
});

const allDeposits = movements.filter((mov) => {
  return mov > 0;
});

const totalDepositsUSD = movements
  .filter((move) => move > 0)
  .map((mov) => mov * eurToUsd)
  .reduce((acc, move) => acc + move, 0);

const allMovements = accounts.map((acc) => acc.movements).flat(1);

const overallBalance = allMovements.reduce((acc, move) => acc + move, 0);

const movementsUI = Array.from(document.querySelectorAll(".movements__value"));
console.log(movementsUI);

// 1
const bankDepositSum = accounts
  .flatMap((acc) => acc.movements)
  .filter((mov) => mov > 0)
  .reduce((sum, move) => sum + move, 0);

console.log("total bank balance", bankDepositSum);

// 2
const numDeposits1000 = accounts
  .flatMap((acc) => acc.movements)
  .reduce((count, move) => (move >= 1000 ? ++count : count), 0);

console.log("total deposits over 1000 dollars", numDeposits1000);

// 3
const { deposits, withdrawals } = accounts
  .flatMap((acc) => acc.movements)
  .reduce(
    (sums, cur) => {
      sums[cur > 0 ? "deposits" : "withdrawals"] += cur;
      return sums;
    },
    {
      deposits: 0,
      withdrawals: 0,
    }
  );

console.log(`Deposits: ${deposits}`, `Withdrawals: ${withdrawals}`);

// 4
function convertTitleCase(title) {
  const exceptions = ["a", "an", "and", "with", "or"];
  const titleArr = title.split(" ").map((word) => {
    return exceptions.includes(word) ? word.toLowerCase() : toProperCase(word);
  });
  const result = titleArr.join(" ");
  return result;
}

function toProperCase(str) {
  return str[0].toUpperCase() + str.substring(1).toLowerCase();
}

convertTitleCase("hey over there and here a coast");
