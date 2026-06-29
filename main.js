// dom elements 
const profileAvatarEl = document.querySelector('.profile-avatar');
const profileNameEl = document.querySelector('.profile-name');
const profileUsernameEl = document.querySelector('.profile-username');

const profileReposEl = document.querySelector('.profile-repos');
const profileFollowersEl = document.querySelector('.profile-followers');
const profileFollowingEl = document.querySelector('.profile-following');

const profileLinkEl = document.querySelector('.profile-link');

// fetch data
const username = 'tauanecustodio';
const URL = `https://api.github.com/users/${username}`;

// fetch 
fetch(URL)
    .then(response => {
        if (!response.ok) {
            throw new Error('Usuário não encontrado');
        }
        return response.json();
    })
    .then(data => {
        // update dom 
        profileAvatarEl.src = data.avatar_url;
        profileNameEl.textContent = data.name;
        profileUsernameEl.textContent = data.login;
        profileReposEl.textContent = data.public_repos;
        profileFollowersEl.textContent = data.followers;
        profileFollowingEl.textContent = data.following;
        profileLinkEl.href = data.html_url;
    })
    .catch(error => console.error('Erro na requisição:', error));