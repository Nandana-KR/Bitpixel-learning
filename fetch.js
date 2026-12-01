console.log("---GET---")
async function getPosts() {
  const Status = document.getElementById("status")
  Status.textContent = "loading.."
  try {

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error(`Could not load posts: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    displayPosts(data);
    Status.textContent = ""
  }

  catch (error) {
    console.error(error);
    Status.textContent = error.message
  }

}

function displayPosts(posts) {

  const ulist = document.getElementById("posts");

  posts.forEach(item => {


    const li = document.createElement("li");
    li.dataset.id = item.id;

    const postId = document.createElement("span");
    postId.textContent = "Post: " + item.id;

    const userId = document.createElement("span");
    userId.textContent = " , User: " + item.userId;

    const title = document.createElement("h3");
    title.textContent = "Title: " + item.title;

    const body = document.createElement("p");
    body.textContent = item.body;

    li.append(postId, userId, title, body);
    ulist.append(li);
  });

}
console.log("HTTP methods")
console.log("---POST---")
async function createPost() {
  try {
    const newPost = {
      title: "My first post",
      body: "This is the text of my post",
      userId: 1,
    };
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify(newPost),
    });
    if (!response.ok) {
      throw new Error(`Could not create posts: ${response.status}`);
    }
    const data = await response.json();
    console.log("POST status:", response.status);
    console.log("Created post:", data);
    displayPosts([data]);
  }
  catch (error) {
    console.error(error);

  }

}

console.log("---PUT---")
async function updatePost() {
  try {
    const updatedPost = {
      id: 1,
      title: "updated title",
      body: "This is fully replaced post",
      userId: 1,
    };
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PUT",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify(updatedPost),
    });
    if (!response.ok) {
      throw new Error(`Could not update posts: ${response.status}`);
    }
    const data = await response.json();
    console.log("PUT status:", response.status);
    console.log("Updated post:", data);
    showUpdatedPost(data);
  }
  catch (error) {
    console.error(error);


  }

}


function showUpdatedPost(post) {
  const li = document.querySelector(`#posts li[data-id="${post.id}"]`);
  if (!li) return;
  li.querySelector("h3").textContent = "Title: " + post.title;
  li.querySelector("p").textContent = post.body;
}


console.log("---PATCH---")
async function editPost() {
  try {

    const response = await fetch("https://jsonplaceholder.typicode.com/posts/2", {
      method: "PATCH",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify({ title: "PATCH title" }),
    });
    if (!response.ok) {
      throw new Error(`Could not edit posts: ${response.status}`);
    }
    const data = await response.json();
    console.log("PATCH status:", response.status);
    console.log("Edited post:", data);
    showUpdatedPost(data);
  }
  catch (error) {
    console.error(error);
  }

}
async function start() {
  await getPosts();
  await createPost();
  await updatePost();
  await editPost();
}
start();