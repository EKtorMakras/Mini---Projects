class Github {
    constructor() {
        this.client_id = '27f2d88df6de35f27b93'
        this.client_secret = '599a59e40062c71c38252e19374f6499f4d98946'
        this.repos_count = 10
        this.repos_sort = 'created: asc';
    }

    async getUser(user) {
        const profileResponse = await fetch(
            `https://api.github.com/users/${user}?client_id=${this.client_id}&client_secret=${this.client_secret}`
        );

        const repoResponse = await fetch(
            `https://api.github.com/users/${user}/repos?per_page=${this.repos_count}&sort=${this.repos_sort}&client_id=${this.client_id}&client_secret=${this.client_secret}`
        );

        const profile = await profileResponse.json()
        const repos = await repoResponse.json()
        // console.log(profile);
        return {
            profile,
            repos //same as profile:profile
        }
    }
}