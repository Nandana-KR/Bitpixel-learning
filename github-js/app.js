const search = document.getElementById("searchBtn")
  .addEventListener("click",()=>{
    const typed=document.getElementById("username").value.trim();
    if(!typed){
      document.getElementById("result").textContent="";
      document.getElementById("status").textContent="Please enter a username";
      return
    }
    searchUser(typed);
  })

const historyKey="Users searched";
function getHistory(){
  try{
  const historyItem=localStorage.getItem(historyKey);
  if(!historyItem){
    return [];
  }
  return JSON.parse(historyItem);
  }catch(error){
    console.log(error);
    return [];
  }
}
function saveSearch(user){
  const saveItem=getHistory();
  const filterItem=saveItem.filter(item=>item!==user);
  filterItem.unshift(user);
  const recentUser=filterItem.slice(0,5)
  localStorage.setItem(historyKey,JSON.stringify(recentUser));
}

function renderHistory(){
const divBtnId=document.getElementById("recent");
divBtnId.textContent=""
getHistory().forEach(name=>{
  const recentButton=document.createElement("button");
  recentButton.classList.add("recentBtn")
  recentButton.textContent = name;
  divBtnId.append(recentButton);
  recentButton.addEventListener("click",()=>{
    document.getElementById("username").value = name;
    searchUser(name);
  })
})
}
renderHistory()


function showSkeleton() {
  const card = document.createElement("div");
  card.classList.add("profile");

  const avatar = document.createElement("div");
  avatar.classList.add("skeleton-line", "skeleton-avatar");

  const name = document.createElement("div");
  name.classList.add("skeleton-line", "skeleton-name");

  const bio = document.createElement("div");
  bio.classList.add("skeleton-line", "skeleton-bio");

  card.append(avatar, name, bio);
  document.getElementById("result").append(card);
}



async function searchUser(username) {
  const searchButton = document.getElementById("searchBtn");
  searchButton.disabled = true;

  document.getElementById("result").textContent = "";
  document.getElementById("status").textContent = "";
  
  try {
    showSkeleton();
    const response = await fetch("https://api.github.com/users/" + username);
    if (!response.ok) {
      let message;

      if (response.status === 404) {
        message = "User not found";
      } else if (response.status === 403 || response.status === 429) {
        message = "Too many requests, try again later";
      } else {
        message = "Something went wrong";
      }

      const err = new Error(message);
      err.status = response.status;
      throw err;
    }
    const data = await response.json();
    document.getElementById("result").textContent = ""; 
    showUser(data);
    saveSearch(data.login);
    renderHistory();
  }
  catch (error) {
    document.getElementById("result").textContent = "";  
    document.getElementById("status").textContent = error.message;

    if (error.status !== 404 && error.status !== 403 && error.status !== 429) {
      const retryBtn = document.createElement("button");
      retryBtn.textContent = "Retry";
      retryBtn.classList.add("search__button");
      retryBtn.addEventListener("click", () => searchUser(username));
      document.getElementById("result").append(retryBtn);
    }

    console.error(error.message);
  }finally{
    searchButton.disabled = false;
  }
}
function showUser(user) {
  const displayName = user.name || user.login;

  const div = document.createElement("div")
  div.classList.add("profile")
  const img = document.createElement("img")
  img.classList.add("profile__avatar")
  img.src = user.avatar_url;
  img.alt =displayName + "'s avatar";
  
  const name = document.createElement("h2")
  name.classList.add("profile__name")
  name.textContent=displayName;
  const bio = document.createElement("p")
  bio.classList.add("profile__bio")
  bio.textContent = user.bio || "No bio";
  const followers = document.createElement("p")
  followers.classList.add("profile__stat")
  followers.textContent = "Followers: " + user.followers;
  const repos = document.createElement("p")
  repos.classList.add("profile__stat")
  repos.textContent = "Repos: " + user.public_repos;
  const location = document.createElement("p")
  location.classList.add("profile__location")
  location.textContent = "Location: " + (user.location || "Not specified");
  div.append(img, name, bio, followers, repos, location);
  document.getElementById("result").append(div);

}

