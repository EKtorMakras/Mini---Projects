// =============== UI elements  =============== //
const container = document.querySelector('.container'),
    form = document.querySelector('#book-form'),
    titleInput = document.querySelector('#title'),
    authorInput = document.querySelector('#author'),
    isbnInput = document.querySelector('#isbn'),
    list = document.querySelector('#book-list');





// =============== Classes  =============== //
class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }
}


class UI {

    //$ **** Add book to list  ****  //
    addBookToList(book) {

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


    //$ **** Show Alert  ****  //
    showAlert(msg, className) {
        const popupDiv = document.createElement('div');
        popupDiv.classList.add('alert', `${className}`);
        popupDiv.appendChild(document.createTextNode(msg));

        container.insertBefore(popupDiv, form);

        setTimeout(() => {
            document.querySelector('.alert').remove();
        }, 2000)
    }


    //$ **** Delete Book  ****  //
    deleteBook(target) {
        if (target.classList.contains('delete')) {
            target.parentElement.parentElement.remove()
        }
    }


    //$ **** Clear Fields  ****  //

    clearFields() {
        titleInput.value = ''
        authorInput.value = ''
        isbnInput.value = ''
    }
}


class Store {

    static getBooks() {
        let books;
        if (localStorage.getItem('books') === null) {
            books = []
        } else {
            books = JSON.parse(localStorage.getItem('books'))
        }
        return books;
    }

    static displayBooks() {
        const books = Store.getBooks();

        books.forEach(book => {
            const ui = new UI;

            // Add book to UI
            ui.addBookToList(book)
        });
    }

    static addBook(book) {
        const books = Store.getBooks();

        books.push(book)

        localStorage.setItem('books', JSON.stringify(books));
    }

    static removeBook(isbn) {
        const books = Store.getBooks();

        console.log(isbn);

        books.forEach((book, index) => {
            if (book.isbn === isbn) {
                books.splice(index, 1)
            }
        })

        localStorage.setItem('books', JSON.stringify(books));
    }
}



// =============== Event Listeners  =============== //
// DOM load
document.addEventListener('DOMContentLoaded', Store.displayBooks())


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

        // Add book to ls
        Store.addBook(book)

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

    if (e.target.classList.contains('delete')) {
        ui.deleteBook(e.target);

        ui.showAlert('Book removed successfully', 'removed');

        Store.removeBook(e.target.parentElement.previousElementSibling.textContent);
    }

    e.preventDefault()
})