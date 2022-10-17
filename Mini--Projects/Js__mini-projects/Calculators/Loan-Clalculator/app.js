// ========= Dom Elements ========= //
const form = document.querySelector('#loan-form');
const amount = document.querySelector('#amount');
const interest = document.querySelector('#interest');
const years = document.querySelector('#years');

const card = document.querySelector('.card');
const heading = document.querySelector('.heading');

const loader = document.querySelector('#loading');
const results = document.querySelector('#results');
const monthlyPayment = document.querySelector('#monthly-payment');
const totalPayment = document.querySelector('#total-payment');
const totalInterest = document.querySelector('#total-interest');





// ========= Event listeners ========= //
form.addEventListener('submit', (e) => {
    // Hide Results
    results.style.display = 'none';

    // Show Loader
    loader.style.display = 'block'

    // 
    setTimeout(() => {
        calculateResults();
    }, 1200)

    e.preventDefault()
})




// ========= Functions ========= //
function calculateResults() {

    const principal = parseFloat(amount.value);
    const calculatedInterest = parseFloat(interest.value) / 100 / 12;
    const calculatedPayments = parseFloat(years.value) * 12;

    const x = Math.pow(1 + calculatedInterest, calculatedPayments);
    const monthly = (principal * x * calculatedInterest) / (x - 1);

    if (isFinite(monthly)) {
        results.style.display = 'block';
        loader.style.display = 'none'

        monthlyPayment.value = monthly.toFixed(2);
        totalPayment.value = (monthly * calculatedPayments).toFixed(2);
        totalInterest.value = ((monthly * calculatedPayments) - principal).toFixed(2);
    } else {
        results.style.display = 'none';
        loader.style.display = 'none'
        showError('Please check your numbers')

    }
}

function showError(error) {
    const errorDiv = document.createElement('div')
    errorDiv.classList.add('alert', 'alert-danger')
    errorDiv.appendChild(document.createTextNode(error));

    if (card.firstElementChild.classList[0] !== 'alert') {
        card.insertBefore(errorDiv, heading)
    }

    setTimeout(() => {
        document.querySelector('.alert').remove();
    }, 2500)

    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('focus', () => {
            document.querySelector('.alert').remove();
        })
    });
}