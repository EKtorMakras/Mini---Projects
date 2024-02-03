class UI  {

  constructor() {
    this.posts = document.querySelector('#posts');
    this.titleInput = document.querySelector('#title');
    this.bodyInput = document.querySelector('#body');
    this.idInput = document.querySelector('#id');
    this.postSubmit = document.querySelector('.post-submit');
    this.forState = 'add';
  }

  showPosts(posts) {
    let output = '';
    
    posts.forEach((post) => {
      output += `
        <div class="card mb-3">
          <div class="card-body" data-id="item-${post.id}">
            <h4 class="card-title">${post.title}</h4>
            <p class="card-text">${post.body}</p>
            <a href="#" class="edit card-link mr-3" data-id="${post.id}">
              <i class="fas fa-edit"></i>
            <a/>
            <a href="#" class="delete card-link" data-id="${post.id}">
              <i class="fas fa-trash"></i>
            <a/>
          </div>
        </div>
      `
    })
    
    this.posts.innerHTML = output;
  }


  showAlert(message, className) {
    this.clearAlert();

    // Create div
    const div = document.createElement('div');
    // Add classes
    div.className = className;
    // Add text
    div.appendChild(document.createTextNode(message));
    // Get parent
    const container = document.querySelector('.postsContainer');
    // Get posts
    const posts = document.querySelector('#posts');
    // Insert alert
    container.insertBefore(div, posts);

    // Timeout after 3 seconds
    setTimeout(() => {
      this.clearAlert();
    },3000)
  }


  clearAlert() {
    const currentAlert = document.querySelector('.alert');

    if (currentAlert) {
      currentAlert.remove();
    }
  }


  clearFields() {
    this.titleInput.value = '';
    this.bodyInput.value = '';
  }


  clearIdInput() {
    this.idInput.value = '';
  }


  fillForm(data) {
    this.titleInput.value = data.title;
    this.bodyInput.value = data.body;
    this.idInput.value = data.id;
  }


  changeFormState(state) {

    if (state === 'edit') {
      this.postSubmit.textContent = 'Update Post'
      this.postSubmit.className = 'post-submit btn btn-warning btn-block'

      // Create cancel button
      const cancelButton = document.createElement('button')
      cancelButton.className = 'post-cancel btn btn-light btn-block'
      cancelButton.appendChild(document.createTextNode('Cancel Edit'))

      // Get Parent
      const cardForm = document.querySelector('.card-form')

      // Get element to insert before
      const formEnd = document.querySelector('.form-end')

      // Insert cancel button
      cardForm.insertBefore(cancelButton, formEnd)
    }

    else {
      this.postSubmit.textContent = 'Post it'
      this.postSubmit.className = 'post-submit btn btn-primary btn-block'

      // Remove cancel button
      if (document.querySelector('.post-cancel')) {
        document.querySelector('.post-cancel').remove()
      }

      // Clear if from hidden field
      this.clearIdInput();

      // Clear Text fields
      this.clearFields();
    }
  }

}

export const ui = new UI();