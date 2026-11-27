const profileData = document.querySelector(".user-data");
const repoList = document.querySelector(".repo-list");
const allReposSection = document.querySelector(".repos");
const repoData = document.querySelector(".repo-data");
const repoBackButton = document.querySelector(".view-repos");
const filterInput = document.querySelector(".filter-repos");
const searchContainer = document.querySelector(".search-container");
const username = "Cesar-V-77";

const fetchUserData = async function () {
  const response = await fetch(`https://api.github.com/users/${username}`);
  const userData = await response.json();

  displayUserData(userData);
};

fetchUserData();

const displayUserData = function (userData) {
  const userDataDiv = document.createElement("div");
  userDataDiv.classList.add("user-info");
  userDataDiv.innerHTML = `<figure>
    <img src="${userData.avatar_url}" alt="user avatar" />
    </figure> 
    <div>
    <p><strong>Name:</strong> ${userData.name}</p>
    <p><strong>Bio:</strong> ${userData.bio}</p>
    <p><strong>Location:</strong> ${userData.location}</p>
    <p><strong>Number of Public Repos:</strong> ${userData.public_repos}</p>
    </div>`;

  profileData.append(userDataDiv);
  fetchUserRepos();
};

const fetchUserRepos = async function () {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
  );
  const reposData = await response.json();

  displayUserRepos(reposData);
};

searchContainer.classList.remove("hide");

const displayUserRepos = function (reposData) {
  for (const repo of reposData) {
    const repoItem = document.createElement("li");
    repoItem.classList.add("repo");
    repoItem.innerHTML = `<button class="repo-name">${repo.name}</button>`;
    repoList.append(repoItem);
  }
};

repoList.addEventListener("click", function (e) {
  if (e.target.matches(".repo-name")) {
    const repoName = e.target.innerText;

    fetchTargetRepo(repoName);
  }
});

const fetchTargetRepo = async function (repoName) {
  const response = await fetch(
    `https://api.github.com/repos/${username}/${repoName}`,
  );
  const repoInfo = await response.json();
  console.log(repoInfo);

  const fetchLanguages = await fetch(repoInfo.languages_url);
  const languageData = await fetchLanguages.json();
  console.log(languageData);
  const languages = [];
  for (const language in languageData) {
    languages.push(language);
  }

  displayTargetRepo(repoInfo, languages);
};

const displayTargetRepo = function (repoInfo, languages) {
  repoData.innerHTML = "";
  const targetRepoDiv = document.createElement("div");
  targetRepoDiv.classList.add("repo-info");
  targetRepoDiv.innerHTML = `<h3><strong>Name:</strong> ${repoInfo.name}</h3>
    <p><strong>Description:</strong> ${repoInfo.description}</p>
    <p><strong>Default Branch:</strong> ${repoInfo.default_branch}</p>
    <p><strong>Languages:</strong> ${languages.join(", ")}</p>
    <div class="button-container">
      <button class="view-repos"><a href="${repoInfo.html_url}" target="_blank" rel="noopener noreferrer">View on GitHub</a></button>
    </div>`;

  repoData.append(targetRepoDiv);

  repoData.classList.remove("hide");
  allReposSection.classList.add("hide");
  repoBackButton.classList.remove("hide");
};

repoBackButton.addEventListener("click", function () {
  allReposSection.classList.remove("hide");
  repoList.classList.remove("hide");
  repoData.classList.add("hide");
  repoBackButton.classList.add("hide");
});

filterInput.addEventListener("input", function (e) {
  const searchText = e.target.value.toLowerCase();
  const repos = document.querySelectorAll(".repo");
  for (const repo of repos) {
    const repoName = repo.innerHTML.toLowerCase();
    if (repoName.includes(searchText)) {
      repo.classList.remove("hide");
    } else {
      repo.classList.add("hide");
    }
  }
});
