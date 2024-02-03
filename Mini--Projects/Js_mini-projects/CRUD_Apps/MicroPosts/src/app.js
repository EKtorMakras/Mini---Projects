import {http} from './http.js';
import { ui } from './ui.js';


// Get posts on load
document.addEventListener('DOMContentLoaded', () => {
  getPosts()
})

// Listen for add post
document.querySelector('.post-submit').addEventListener('click', addPost);

// Listen for edit state
document.querySelector('#posts').addEventListener('click', enableEdit);;

// Listen for delete post
document.querySelector('#posts').addEventListener('click', deletePost);

// Listen for cancel edit state
document.querySelector('.card-form').addEventListener('click', cancelEdit);;

// Get Posts
async function getPosts() {

  try {
    const data = await http.get('http://localhost:3000/posts')
    ui.showPosts(data)
  }
  catch (error) {
    console.log(error)
  }
}


// Submit Post
function addPost(event) {
  const title = document.querySelector('#title').value;
  const body = document.querySelector('#body').value;

  const id = document.querySelector('#id').value;

  const data = {
    title,
    body
  }

  // Validate Inputs
  if (title === '' || body === '') {
    ui.showAlert('Please fill in all fields', 'alert alert-danger');
    return
  }

  // Check if we are at edit state
  if (id) {
    
    // Make a put request
    http.put(`http://localhost:3000/posts/${id}`, data)
      .then(data => {
        ui.showAlert('Post updated', 'alert alert-success')
        ui.changeFormState('add')
        getPosts()
    })
    .catch(err => console.log(err))
  }

  else {
  
    // Make a post request
    http.post('http://localhost:3000/posts', data)
      .then(data => {
        ui.showAlert('Post added', 'alert alert-success')
        ui.clearFields()
        getPosts()
    })
    .catch(err => console.log(err))
  }

 
}


// Delete Post
function deletePost(event) {
  event.preventDefault();

  if (event.target.closest('.delete')) {
    const parentEl = event.target.closest('.delete')
    const id = parentEl.getAttribute('data-id')
    if (confirm('Are you sure?')) {
      http.delete(`http://localhost:3000/posts/${id}`)
      .then(data => {
          ui.showAlert('Post deleted', 'alert alert-danger')
          getPosts()
        })
      .catch(err => console.log(err))
    }
  }
}


// Enable Edit State
function enableEdit(event) {
  event.preventDefault();

  if (event.target.closest('.edit')) {
    const parentBtnEl = event.target.closest('.edit')
    const id = parentBtnEl.getAttribute('data-id')

    const parentDivEl = parentBtnEl.closest(`[data-id="item-${id}"]`)

    const title = parentDivEl.querySelector('.card-title').textContent;
    const body = parentDivEl.querySelector('.card-text').textContent;

    const data = {
      id,
      title,
      body
    }

    ui.fillForm(data)

    ui.changeFormState('edit')
  }
}


// Cancel Edit State
function cancelEdit(event) {

  event.preventDefault();

  if (event.target.classList.contains('post-cancel')) {
    ui.changeFormState('add')
  }

}