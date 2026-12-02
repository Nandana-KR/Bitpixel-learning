const Status = document.getElementById("status");
const cardContainer = document.getElementById("users");

function showSkeleton() {
  cardContainer.textContent = "";
  for (let i = 0; i < 3; i++) {
    const div = document.createElement("div");
    div.classList.add("card");
    const div1 = document.createElement("div");
    div1.classList.add("skeleton-line", "skeleton-name");
    const div2 = document.createElement("div");
    div2.classList.add("skeleton-line", "skeleton-email");
    const div3 = document.createElement("div");
    div3.classList.add("skeleton-line", "skeleton-city");
    div.append(div1, div2, div3);
    cardContainer.append(div);
  }

}

async function loadUser() {
  Status.textContent = "loading..";
  showSkeleton();
  try {
    const response = await fetchWithRetry();
    cardContainer.textContent = "";

    //const response = await fetch("https://jsonplaceholder.typicode.com/users?username=nobody");

    if (response.length === 0) {
      Status.textContent = "No users found";

      return
    }
    response.forEach(element => {
      const div = document.createElement("div");
      const divclass = div.classList.add("card");
      cardContainer.append(div);
      const name = document.createElement("h3");
      name.textContent = element.name;
      const email = document.createElement("p");
      email.textContent = element.email;
      const city = document.createElement("p");
      city.textContent = element.address.city;

      div.append(name, email, city);

    });
    Status.textContent = "";

  } catch (error) {
    console.error(error.message);
    cardContainer.textContent = "";
    Status.textContent = error.message

    const retryBtn = document.createElement("button");
    retryBtn.textContent = "Retry";
    retryBtn.addEventListener("click", loadUser);
    cardContainer.append(retryBtn);
  }
}
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
async function fetchWithRetry() {

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      //const response = await fetch("https://jsonplaceholder.typicode.com/users");
      //const response = await fetch("https://jsonplaceholder.typicode.com/users?username=nobody");
      const response = await fetch("https://jsonplaceholder.invalid/users");

      if (!response.ok) {
        const err = new Error(`Could not load posts: ${response.status}`);
        err.status = response.status;
        throw err;
      }
      return await response.json();
    } catch (error) {
      if (attempt === 3 || error.status === 404) {
        throw error
      }
      Status.textContent = `Attempt ${attempt + 1} of 3...`;
      await wait(1000);
    }
  }
}
document.getElementById("loadBtn").addEventListener("click", loadUser);