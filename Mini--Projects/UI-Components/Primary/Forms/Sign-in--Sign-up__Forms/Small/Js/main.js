
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (evt) => {
        evt.preventDefault();
    })
})


//% ***************  Dynamic Forms  *************** //

//$ --------------- slidingForm1 --------------- $//

const slidingForm1Container = document.getElementById('slidingForm1__form-container');
const slidingForm1Link = document.querySelectorAll('.slidingForm1__form-link');


slidingForm1Link.forEach(item => {
    item.addEventListener('click', () => {
        slidingForm1Container.classList.toggle('active');
    })
})

//$ --------------- End of slidingForm1 --------------- $//




//$ --------------- slidingForm2 --------------- $//

const slidingForm2Container = document.getElementById('slidingForm2__form-container');
const slidingForm2Btn = document.querySelector('.slidingForm2__form-overlay__btn');


slidingForm2Btn.addEventListener('click', () => {
    slidingForm2Container.classList.toggle('active');
})

//$ --------------- End of slidingForm2 --------------- $//



//$ --------------- slidingForm3 --------------- $//

const slidingForm3SignUp = document.getElementById('slidingForm3__overlay--sign-up');
const slidingForm3SignIn = document.getElementById('slidingForm3__overlay--sign-in');
const slidingForm3Container = document.getElementById('slidingForm3__form-container');

slidingForm3SignUp.addEventListener('click', () => {
    slidingForm3Container.classList.add('right-panel-active')
})

slidingForm3SignIn.addEventListener('click', () => {
    slidingForm3Container.classList.remove('right-panel-active')
})

//$ --------------- End of slidingForm3 --------------- $//



//% ***************  End Of Dynamic Forms  *************** //




//% ***************  Specific Website Forms  *************** //


//$ --------------- netflixForm --------------- $//

const inputs = document.querySelectorAll('form .netflixForm__form-group .netflixForm__form-input');


//@ -------- Functions ---------- //

function validateInput(e) {


    // array of states
    const states = ['valid', 'not-valid'];

    let classes;

    if (e.target.value.length === 0) {
        // input is empty, fire an alert
        classes = states[1];
    } else {
        classes = states[0];
    }

    console.log(classes);

    // remove the previous class from label
    e.target.nextElementSibling.classList.remove(...states);

    // add the new class to label
    e.target.nextElementSibling.classList.add(classes)



    // generate or remove alert
    if (classes === 'not-valid') {

        // In case alert does not already exist,add alert
        if (e.target.parentElement.nextElementSibling.classList[0] !== 'alert') {

            const errorDiv = document.createElement('div')
            errorDiv.appendChild(document.createTextNode('This field is mandatory'));
            errorDiv.classList.add('alert');


            e.target.parentElement.parentElement.insertBefore(errorDiv,
                e.target.parentElement.nextElementSibling
            );
        }
    } else {
        // the input has something
        if (e.target.parentElement.nextElementSibling.classList[0] === 'alert') {
            e.target.parentElement.nextElementSibling.remove();
        }
    }
}


// Listener for inputs
inputs.forEach(input => {
    input.addEventListener('blur', validateInput);
    input.addEventListener('input', validateInput);
})



//% ---------- Show/Hide Password ---------- //

const togglePassword = document.querySelector('.netflixForm__form-toggle-password')

togglePassword.addEventListener('click', e => {

    const passwordInput = document.querySelector('#password');

    // check if show class already exists
    if (e.target.classList.contains('show')) {
        e.target.classList.remove('show')

        // change the content to hide
        e.target.textContent = 'Hide';

        // change the type of the input to text
        passwordInput.type = 'text';
    }
    //
    else {
        // add a show class
        e.target.classList.add('show')

        // change the content to show
        e.target.textContent = 'Show';

        // change the type of the input to password
        passwordInput.type = 'password';
    }


})


//$ --------------- End Of netflixForm --------------- $//


//% ***************  End Of Specific Website Forms  *************** //






//* ------------------------- End Of Login Forms ------------------------- *//