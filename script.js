const API_KEY = "b7ce35cf-93ce-4b77-9099-5202f32d4d59";
const BASE_URL = "https://content.guardianapis.com/search";

const blogContainer = document.getElementById("blogContainer");
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const themeBtn = document.getElementById("themeBtn");
const exploreBtn = document.getElementById("exploreBtn");
const topBtn = document.getElementById("topBtn");

let allBlogs = [];
let currentPage = 1;

const categoryMap = {
    All: "",
    Technology: "technology",
    Programming: "programming",
    AI: "artificial intelligence",
    Travel: "travel",
    Lifestyle: "lifestyle",
    Food: "food",
    Fashion: "fashion",
    Beauty: "beauty"
};

// ===============================
// Fetch Blogs
// ===============================

async function fetchBlogs(keyword = "") {

    blogContainer.innerHTML = `
        <h2 style="text-align:center">
            Loading Articles...
        </h2>
    `;

    let url =
`${BASE_URL}?show-fields=thumbnail,trailText&page-size=12&page=${currentPage}&api-key=${API_KEY}`;

    if (keyword.trim() !== "") {
        url += `&q=${encodeURIComponent(keyword)}`;
    }

    try {

        const response = await fetch(url);
        const data = await response.json();

        allBlogs = data.response.results || [];

        displayBlogs(allBlogs);

    }

    catch (error) {

        console.error(error);

        blogContainer.innerHTML = `
        <h2 style="text-align:center;color:red;">
            Failed to load articles.
        </h2>
        `;

    }

}

// ===============================
// Display Blogs
// ===============================

function displayBlogs(blogs) {

    blogContainer.innerHTML = "";

    if (blogs.length === 0) {

        blogContainer.innerHTML = `
        <h2 style="text-align:center">
            No Articles Found
        </h2>
        `;

        return;
    }

    blogs.forEach(blog => {

        const image =
            blog.fields?.thumbnail ||
            "https://via.placeholder.com/400x220";

        const description =
            blog.fields?.trailText ||
            "No description available.";

        blogContainer.innerHTML += `

        <div class="blog-card">

            <img src="${image}" alt="${blog.webTitle}">

            <div class="blog-content">

                <p class="category">

                    ${blog.sectionName}

                </p>

                <h3>

                    ${blog.webTitle}

                </h3>

                <p>

                    ${description}

                </p>

                <a
                    href="${blog.webUrl}"
                    target="_blank"
                    class="read-btn">

                    Read Article →

                </a>

                <button
                    class="bookmark-btn"
                    onclick="bookmarkBlog('${blog.webUrl}')">

                    ⭐ Bookmark

                </button>

            </div>

        </div>

        `;

    });

}

// ===============================
// Search
// ===============================

searchBtn.addEventListener("click", async () => {

    const keyword = searchInput.value.trim();

    await fetchBlogs(keyword);

    document.getElementById("blogs").scrollIntoView({

        behavior: "smooth"

    });

});

// Press Enter

searchInput.addEventListener("keydown", function(e){

    if(e.key==="Enter"){

        e.preventDefault();

        searchBtn.click();

    }

});

// ===============================
// Categories
// ===============================

const buttons =
document.querySelectorAll(".category-buttons button");

buttons.forEach(button=>{

    button.addEventListener("click",async()=>{

        document
        .querySelector(".category-buttons .active")
        ?.classList.remove("active");

        button.classList.add("active");

        await fetchBlogs(
            categoryMap[button.dataset.category]
        );

        document
        .getElementById("blogs")
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});
// ===============================
// Bookmark
// ===============================

function bookmarkBlog(url) {

    let bookmarks =
        JSON.parse(localStorage.getItem("bookmarks")) || [];

    if (!bookmarks.includes(url)) {

        bookmarks.push(url);

        localStorage.setItem(
            "bookmarks",
            JSON.stringify(bookmarks)
        );

        alert("✅ Blog bookmarked successfully!");

    } else {

        alert("⭐ This blog is already bookmarked!");

    }

}

// ===============================
// Explore More Button
// ===============================

if (exploreBtn) {

    exploreBtn.addEventListener("click", () => {

        document.getElementById("blogs").scrollIntoView({

            behavior: "smooth"

        });

    });

}

// ===============================
// Dark Mode
// ===============================

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }
    themeBtn.innerHTML =

document.body.classList.contains("dark")

?

'<i class="fa-solid fa-sun"></i>'

:

'<i class="fa-solid fa-moon"></i>';
});


// ===============================
// Newsletter
// ===============================

const subscribeBtn =
document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", () => {

    const email =
    document.getElementById("email").value.trim();

    if (email === "") {

        alert("Please enter your email.");

        return;

    }

    localStorage.setItem("subscriber", email);

    alert("🎉 Thank you for subscribing!");

    document.getElementById("email").value = "";

});

// ===============================
// Contact Form
// ===============================

const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
    document.getElementById("name").value.trim();

    const email =
    document.getElementById("contactEmail").value.trim();

    const message =
    document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all the fields.");

        return;

    }

    alert("✅ Message sent successfully!");

    contactForm.reset();

});

// ===============================
// Back To Top
// ===============================

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Load Blogs Initially
// ===============================

fetchBlogs();

const loadMoreBtn = document.getElementById("loadMoreBtn");

loadMoreBtn.addEventListener("click", () => {

    currentPage++;

    fetchBlogs(searchInput.value);

});