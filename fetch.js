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
getPosts();

function displayPosts(posts) {
  const ulist = document.getElementById("posts");

  posts.forEach(item => {
    const li = document.createElement("li");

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