const API_URL = "https://jsonplaceholder.typicode.com/posts";

const statusEl = document.querySelector("#status");
const postsEl = document.querySelector("#posts");
const postSearch = document.querySelector("#postSearch");

let allPosts = [];

function render(posts) {
  postsEl.innerHTML = "";

  if (posts.length === 0) {
    statusEl.textContent = "No posts match your search.";
    return;
  }
  statusEl.textContent = "";

  posts.slice(0, 10).forEach((p) => {
    const card = document.createElement("article");
    card.className = "notice-card";

    const title = document.createElement("h3");
    title.textContent = p.title;

    const body = document.createElement("p");
    body.textContent = p.body;

    card.append(title, body);
    postsEl.appendChild(card);
  });
}

async function loadPosts() {
  statusEl.classList.remove("error");
  statusEl.textContent = "Loading...";

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Server answered ${res.status}`);

    allPosts = await res.json();
    console.log(allPosts.length); // should print 100
    render(allPosts);
  } catch (err) {
    console.error(err);
    statusEl.classList.add("error");
    statusEl.textContent =
      "Sorry, the posts could not be loaded. Please try again.";
  }
}

postSearch?.addEventListener("input", () => {
  const text = postSearch.value.trim().toLowerCase();
  render(allPosts.filter((p) => p.title.toLowerCase().includes(text)));
});

loadPosts();