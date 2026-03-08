let searchBtn = document.querySelector('.search');
let userInp = document.querySelector('.userInp');
let card = document.querySelector('.resultCard');

function getProfileData(username) {
    return fetch(`https://api.github.com/users/${username}`).then(raw => {
        if (!raw.ok) throw new Error('Invalid username');
        else return raw.json();
    });
}

function userProfileDecoration(details){
    let data = `<div class="leftSide">
    <img src="${details.avatar_url}"
    alt="">
    </div>
    <div class="rightSide">
    <h1 class="name">${details.name}</h1>
    <h4 class="userid">@${details.login}</h4>
    <h3 class="bio">${details.bio ? details.bio : ""}</h3>
    <div class="info">
    <h3>Public Repos: <span>${details.public_repos}</span></h3>
    <h3>Followers: <span>${details.followers}</span></h3>
    <h3>Following: <span>${details.following}</span></h3>
    <h3>Location: <span>${details.location ? details.location : 'N/A'}</span></h3>
    <h3>Company: <span>${details.company ? details.company : 'N/A'}</span></h3>
    <h3>Blog: <span class="blog">${details.blog}</span></h3>
    </div>`;
    
    card.innerHTML = data;
}

searchBtn.addEventListener('click',function(){
    let username = userInp.value.trim();
    if(username.length > 0){
        getProfileData(username).then(data => {
        userProfileDecoration(data);
    });
    }
    else{
        alert('Give Username');
    }
});