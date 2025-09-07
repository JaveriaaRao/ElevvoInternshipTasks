const posts = document.querySelectorAll(".cardCon");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filterBtn");
const paginationContainer = document.getElementById("pagination");

let currentPage = 1;
const postsPerPage = 4;

// Show posts with pagination
function displayPosts(page) {
  const start = (page - 1) * postsPerPage;
  const end = start + postsPerPage;

  posts.forEach((post, index) => {
    if (index >= start && index < end) {
      post.style.display = "block";
    } else {
      post.style.display = "none";
    }
  });
}

// Create pagination buttons
function setupPagination() {
  paginationContainer.innerHTML = "";
  const totalPages = Math.ceil(posts.length / postsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    if (i === currentPage) btn.classList.add("active");

    btn.addEventListener("click", () => {
      currentPage = i;
      displayPosts(currentPage);
      setupPagination();
    });

    paginationContainer.appendChild(btn);
  }
}

// Filter posts by category
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    posts.forEach(post => {
      if (category === "all" || post.dataset.category === category) {
        post.style.display = "block";
      } else {
        post.style.display = "none";
      }
    });
  });
});

// Search posts by title
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  posts.forEach(post => {
    const title = post.querySelector(".cardtitle").innerText.toLowerCase();
    if (title.includes(value)) {
      post.style.display = "block";
    } else {
      post.style.display = "none";
    }
  });
});


displayPosts(currentPage);
setupPagination();
