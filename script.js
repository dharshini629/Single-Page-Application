const content = document.getElementById("content");

// Define views (pages)
const pages = {
  home: `<h1>Welcome to the Home Page</h1><p>This is a simple SPA example.</p>`,
  about: `<h1>About Us</h1><p>We are building a basic single page application.</p>`,
  contact: `<h1>Contact</h1><p>Email us at contact@example.com</p>`
};

// Function to render content based on page
function renderPage(page) {
  content.innerHTML = pages[page] || "<h1>404 - Page not found</h1>";
}

// Handle clicks on nav links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const page = e.target.getAttribute("data-page");
    renderPage(page);
    history.pushState({ page }, "", `#${page}`);
  });
});

// Handle browser back/forward
window.addEventListener("popstate", (event) => {
  const page = event.state?.page || "home";
  renderPage(page);
});

// Load initial view
const initialPage = location.hash.replace("#", "") || "home";
renderPage(initialPage);
history.replaceState({ page: initialPage }, "", `#${initialPage}`);
