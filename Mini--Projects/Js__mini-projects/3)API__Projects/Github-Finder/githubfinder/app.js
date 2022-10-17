const github = new Github;
const ui = new UI;

// ================== DOM Elements ================== //
const searchInputEl = document.querySelector('#searchUser');






// ================== Event Listeners ================== //
searchInputEl.addEventListener('keyup', (e) => {
    const userText = e.target.value;

    if (userText) {
        github.getUser(userText)
            .then(data => {
                if (data.profile.message === 'Not Found') {
                    ui.showAlert('User Not Found', 'alert alert-danger')
                } else {
                    // Show Profile
                    ui.showProfile(data.profile);
                    ui.showRepos(data.repos);
                }
            })
    } else {
        ui.clearProfile()
    }
})