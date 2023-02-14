// =============== UI elements  =============== //
const container = document.querySelector('.container'),
    form = document.querySelector('#book-form'),
    titleInput = document.querySelector('#title'),
    authorInput = document.querySelector('#author'),
    isbnInput = document.querySelector('#isbn'),
    list = document.querySelector('#book-list');



// =============== Constructor Functions  =============== //

//# ***** Book ****** //
function Book(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
}


//# ***** UI ****** //

function UI() {}

UI.prototype.addBookToList = function (book) {

    // Create tr element
    const row = document.createElement('tr')

    // Insert cols to row
    row.innerHTML = `
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.isbn}</td>
    <td><a href="#" class="delete">X</a></td>
    `

    // Append to list
    list.appendChild(row)
}

UI.prototype.clearFields = function () {
    titleInput.value = ''
    authorInput.value = ''
    isbnInput.value = ''
}


UI.prototype.showAlert = function (msg, className) {
    const popupDiv = document.createElement('div');
    popupDiv.classList.add('alert', `${className}`);
    popupDiv.appendChild(document.createTextNode(msg));

    container.insertBefore(popupDiv, form);

    setTimeout(() => {
        document.querySelector('.alert').remove();
    }, 2000)
}


UI.prototype.deleteBook = function (target) {
    if (target.classList.contains('delete')) {
        target.parentElement.parentElement.remove()
    }
}

// =============== Event Listeners  =============== //
// Add book
form.addEventListener('submit', (e) => {

    const title = titleInput.value,
        author = authorInput.value,
        isbn = isbnInput.value;

    // Initiate book
    const book = new Book(title, author, isbn);

    // Initiate UI
    const ui = new UI();



    // Validation
    if (title === '' || author === '' || isbn === '') {
        ui.showAlert('Please fill in all the fields', 'error')
    } else {

        // Add book to list
        ui.addBookToList(book);

        // Show Alert 
        ui.showAlert('book added successfully', 'success')

        // Clear Fields
        ui.clearFields();

    }

    e.preventDefault();
})


//Delete Book
list.addEventListener('click', (e) => {

    const ui = new UI();

    ui.deleteBook(e.target)

    ui.showAlert('Book removed successfully', 'removed')

    e.preventDefault()
})