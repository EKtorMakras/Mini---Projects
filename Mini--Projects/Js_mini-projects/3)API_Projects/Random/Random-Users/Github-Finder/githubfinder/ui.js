class UI {
    constructor() {
        this.profile = document.querySelector('#profile');
    }


    showProfile(user) {
        console.log(user);


        this.profile.innerHTML = `
        <div class = "card card-body mb-3">
            <div class="row">
                <div class="col-md-3">
                    <img class="img-fluid mb-2" src="${user.avatar_url}">
                    <a href="${user.html_url}" target="blank" class="btn btn-block btn-primary mb-4">
                        View Profile
                    </a>
                </div>

                <div class="col-md-9">
                    <span class="badge badge-primary mt-2">
                        Public Repos : ${user.public_repos}
                    </span>
                    <span class="badge badge-secondary mt-2">
                        Public Gists : ${user.public_gists}
                    </span>
                    <span class="badge badge-success mt-2">
                        Followers: ${user.followers}
                    </span>
                    <span class="badge badge-info mt-2">
                        Following : ${user.following}
                    </span>

                    <br><br>

                    <ul class = "list-group">
                        <li class="list-group-item">
                            Company : ${user.company}
                        </li>
                        <li class="list-group-item">
                            Website/Blog : ${user.blog}
                        </li>
                        <li class="list-group-item">
                            Location : ${user.location}
                        </li>
                        <li class="list-group-item">
                            Member Since : ${user.created_at}
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <h3 class="page-heading mb-3">Latest Repos</h3>
        <div id="repos"></div>
        `
    }

    showRepos(repos) {
        let output = '';

        repos.forEach(repo => {
            output += `
            <div class="card card-body mb-2">
                <div class="row">
                    <div class="col-md-6">
                        <a href="${repo.html_url}" target="blank">${repo.name}</a>
                    </div>
                    <div class="col-md-6">
                        <span class="badge badge-primary mt-2">
                            Stars : ${repo.stargazers_count}
                        </span>
                        <span class="badge badge-secondary mt-2">
                            Watchers : ${repo.watchers_count}
                        </span>
                        <span class="badge badge-success mt-2">
                            Forks: ${repo.forks_count}
                        </span>
                    </div>
                </div>
            </div>
            `
        });
        document.querySelector('#repos').innerHTML = output;;
        console.log(repos);
    }

    showAlert(msg, classes) {

        // Clear previous alerts if any
        this.clearAlert()
        // Create Div
        const div = document.createElement('div');
        // Add classes
        div.className = classes;
        // Add Text
        div.appendChild(document.createTextNode(msg))
        // Get Parent
        const parent = document.querySelector('.searchContainer');
        // Get Search Box
        const search = document.querySelector('.search');
        // Insert Alert
        parent.insertBefore(div, search);
        // Remove Alert after 2s
        setTimeout(() => {
            this.clearAlert()
        }, 2000);
    }

    clearAlert() {
        const currentAlert = document.querySelector('.alert');

        if (currentAlert) {
            currentAlert.remove();
        }
    }

    clearProfile() {
        this.profile.innerHTML = '';
    }
}