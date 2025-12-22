let usernameinp = document.querySelector(".usernameinp");
let search = document.querySelector(".search");
let card = document.querySelector(".card");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((res) => {
    if (!res.ok) throw new Error("user not found");
    else return res.json();
  });
}

function getRepos(username) {
  return fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`
  ).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch repos...");
    else return res.json();
  });
}

let animation = `<div class="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center space-x-6 mb-22">
      <div class="w-24 h-24 rounded-full bg-gray-700 animate-pulse"></div>
      <div class="flex-1 space-y-3">
        <div class="h-6 bg-gray-700 rounded w-1/3 animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-1/2 animate-pulse"></div>
        <div class="flex space-x-4 pt-2">
          <div class="h-4 bg-gray-700 rounded w-16 animate-pulse"></div>
          <div class="h-4 bg-gray-700 rounded w-16 animate-pulse"></div>
          <div class="h-4 bg-gray-700 rounded w-16 animate-pulse"></div>
        </div>
      </div>
    </div>

    
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <div class="bg-gray-800 p-5 rounded-2xl shadow-lg space-y-3">
        <div class="h-5 bg-gray-700 rounded w-2/3 animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-full animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-3/4 animate-pulse"></div>
      </div>

      <div class="bg-gray-800 p-5 rounded-2xl shadow-lg space-y-3">
        <div class="h-5 bg-gray-700 rounded w-1/2 animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-full animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-2/3 animate-pulse"></div>
      </div>

      <div class="bg-gray-800 p-5 rounded-2xl shadow-lg space-y-3">
        <div class="h-5 bg-gray-700 rounded w-3/4 animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-full animate-pulse"></div>
        <div class="h-4 bg-gray-700 rounded w-1/2 animate-pulse"></div>
      </div>

    </div>`;

function decorateProfileDetails(details, repos) {
  let data = `<div class="prof min-w-[fit-content] bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
      <img src="${
        details.avatar_url
      }" alt="Profile" class="w-28 h-28 rounded-full border-4 border-gray-700">
      <div class="flex-1 text-center sm:text-left">
        <h2 class="text-2xl font-bold text-white">${
          details.name ? details.name : "N/A"
        }</h2>
        <p class="text-gray-400">${details.login ? details.login : "N/A"}</p>
        <p class="text-gray-300 mt-2">${details.bio ? details.bio : "N/A"}</p>
        <p class="text-gray-300 mt-2">${
          details.location ? details.location : "N/A"
        }</p>
        <div class="flex justify-center sm:justify-start space-x-6 mt-4 text-gray-400">
          <span><strong class="text-white">${
            details.followers ? details.followers : "N/A"
          }</strong> Followers</span>
          <span><strong class="text-white">${
            details.following ? details.following : "N/A"
          }</strong> Following</span>
          <span><strong class="text-white">${
            details.public_repos ? details.public_repos : "N/A"
          }</strong> Repos</span>
        </div>
      </div>
    </div>
  </div>

 
  <div class="w-full max-w-5xl mt-10">
    <h3 class="text-2xl font-semibold text-white mb-6">Repositories</h3>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      
      
      <div class="repo1 min-w-[fit-content] bg-gray-800 p-5 rounded-2xl shadow-lg hover:shadow-xl transition">
        <h4 class="font-bold text-lg text-blue-400">${
          repos[0].name ? repos[0].name : "N/A"
        }</h4>
        <p class="text-gray-400 text-sm mt-2">${
          repos[0].description ? repos[0].description : "N/A"
        }</p>
        <div class="flex justify-between items-center mt-4 text-sm text-gray-500">
          <span>⭐ ${
            repos[0].stargazers_count ? repos[0].stargazers_count : "N/A"
          }</span>
          <span>🍴 ${repos[0].forks_count ? repos[0].forks_count : "N/A"}</span>
        </div>
      </div>

      <div class="repo2 min-w-[fit-content] bg-gray-800 p-5 rounded-2xl shadow-lg hover:shadow-xl transition">
        <h4 class="font-bold text-lg text-blue-400">${repos[1].name}</h4>
        <p class="text-gray-400 text-sm mt-2">${
          repos[1].description ? repos[1].description : "N/A"
        }</p>
        <div class="flex justify-between items-center mt-4 text-sm text-gray-500">
          <span>⭐ ${
            repos[1].stargazers_count ? repos[1].stargazers_count : "N/A"
          }</span>
          <span>🍴 ${repos[1].forks_count ? repos[1].forks_count : "N/A"}</span>
        </div>
      </div>

      <div class="repo3 min-w-[fit-content] bg-gray-800 p-5 rounded-2xl shadow-lg hover:shadow-xl transition">
        <h4 class="font-bold text-lg text-blue-400">${repos[2].name}</h4>
        <p class="text-gray-400 text-sm mt-2">${
          repos[2].description ? repos[2].description : "N/A"
        }</p>
        <div class="flex justify-between items-center mt-4 text-sm text-gray-500">
          <span>⭐ ${
            repos[2].stargazers_count ? repos[2].stargazers_count : "N/A"
          }</span>
          <span>🍴 ${repos[2].forks_count ? repos[2].forks_count : "N/A"}</span>
        </div>
      </div>

    </div>`;
  card.innerHTML = data;

  document.querySelector('.prof').addEventListener('click',()=>{
  location.href = `https://github.com/${details.login}` })

  document.querySelector('.repo1').addEventListener('click',()=>{
  location.href = `https://github.com/${details.login}/${repos[0].name}` })

  document.querySelector('.repo2').addEventListener('click',()=>{
  location.href = `https://github.com/${details.login}/${repos[1].name}` })

  document.querySelector('.repo3').addEventListener('click',()=>{
  location.href = `https://github.com/${details.login}/${repos[2].name}` })

}

search.addEventListener("click", (e) => {
  e.preventDefault();
  card.innerHTML = animation;
  setTimeout(() => {
    let username = usernameinp.value.trim();
    if (username.length > 0) {
      getProfileData(username)
        .then((data) => {
          getRepos(username).then((repos) => {
            decorateProfileDetails(data, repos);
          });
        })
        .catch((err) => {
          card.innerHTML = `<p class="text-red-500">${err.message}</p>`;
        });
    }
  }, 1000);
});


