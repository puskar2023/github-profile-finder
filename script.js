const usernameinp = document.querySelector(".usernameinp");
const search = document.querySelector(".search");
const card = document.querySelector(".card");



function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((res) => {
    if (!res.ok) throw new Error("User not found");
    return res.json();
  });
}

function getRepos(username) {
  return fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=3`
  ).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch repositories");
    return res.json();
  });
}



const animation = `
<div class="w-full max-w-4xl mx-auto bg-gray-800 p-6 rounded-2xl shadow-lg animate-pulse">
  <div class="flex flex-col sm:flex-row gap-6 items-center">
    <div class="w-24 h-24 bg-gray-700 rounded-full"></div>
    <div class="flex-1 space-y-3 w-full">
      <div class="h-6 bg-gray-700 rounded w-1/3"></div>
      <div class="h-4 bg-gray-700 rounded w-1/2"></div>
      <div class="h-4 bg-gray-700 rounded w-full"></div>
    </div>
  </div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
  <div class="h-40 bg-gray-800 rounded-2xl animate-pulse"></div>
  <div class="h-40 bg-gray-800 rounded-2xl animate-pulse"></div>
  <div class="h-40 bg-gray-800 rounded-2xl animate-pulse"></div>
</div>
`;



function decorateProfileDetails(details, repos) {
  const repoCards = repos
    .map(
      (repo) => `
      <div 
        class="repo-card w-full bg-gray-800 cursor-pointer p-5 rounded-2xl shadow-lg hover:shadow-xl transition"
        data-repo="${repo.name}"
      >
        <h4 class="font-bold text-lg text-blue-400 truncate">${repo.name}</h4>
        <p class="text-gray-400 text-sm mt-2 line-clamp-2">
          ${repo.description || "No description"}
        </p>
        <div class="flex justify-between mt-4 text-sm text-gray-500">
          <span>⭐ ${repo.stargazers_count}</span>
          <span>🍴 ${repo.forks_count}</span>
        </div>
      </div>
    `
    )
    .join("");

  card.innerHTML = `
  <div 
    class="prof w-full max-w-4xl mx-auto bg-gray-800 p-6 cursor-pointer rounded-2xl shadow-lg 
           flex flex-col sm:flex-row gap-6 items-center sm:items-start"
  >
    <img 
      src="${details.avatar_url}" 
      class="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-gray-700"
    />

    <div class="flex-1 text-center sm:text-left">
      <h2 class="text-2xl font-bold text-white">${details.name || "N/A"}</h2>
      <p class="text-gray-400">@${details.login}</p>
      <p class="text-gray-300 mt-2">${details.bio || "No bio available"}</p>
      <p class="text-gray-400 mt-1">${details.location || ""}</p>

      <div class="flex flex-wrap justify-center sm:justify-start gap-4 mt-4 text-gray-400">
        <span><strong class="text-white">${details.followers}</strong> Followers</span>
        <span><strong class="text-white">${details.following}</strong> Following</span>
        <span><strong class="text-white">${details.public_repos}</strong> Repos</span>
      </div>
    </div>
  </div>


  <div class="w-full max-w-5xl mx-auto mt-10">
    <h3 class="text-2xl font-semibold text-white mb-6 text-center sm:text-left">
      Latest Repositories
    </h3>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${repoCards}
    </div>
  </div>
  `;


  document.querySelector(".prof").addEventListener("click", () => {
    window.open(`https://github.com/${details.login}`, "_blank");
  });

  document.querySelectorAll(".repo-card").forEach((card) => {
    card.addEventListener("click", () => {
      const repoName = card.dataset.repo;
      window.open(
        `https://github.com/${details.login}/${repoName}`,
        "_blank"
      );
    });
  });
}



search.addEventListener("click", (e) => {
  e.preventDefault();

  const username = usernameinp.value.trim();
  if (!username) return;

  card.innerHTML = animation;

  setTimeout(() => {
    getProfileData(username)
      .then((data) => {
        return getRepos(username).then((repos) => {
          decorateProfileDetails(data, repos);
        });
      })
      .catch((err) => {
        card.innerHTML = `
          <p class="text-red-500 text-center mt-6 text-lg">
            ${err.message}
          </p>
        `;
      });
  }, 1000);
});


usernameinp.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    search.click();
  }
});


