// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Basic "Recently Viewed" feature
const productCards = document.querySelectorAll(".product-card");
const recentRow = document.getElementById("recentRow");
const searchInput = document.getElementById("searchInput");

function addRecentlyViewed(card) {
  const name = card.dataset.name;
  const img = card.querySelector("img").src;

  // Check if already added
  if ([...recentRow.children].some((c) => c.dataset.name === name)) return;

  const div = document.createElement("div");
  div.className = "recent-card";
  div.dataset.name = name;
  div.innerHTML = `
    <img src="${img}" alt="${name}" style="width:100%;border-radius:10px;aspect-ratio:4/3;object-fit:cover;">
    <p style="font-size:.8rem;margin:.5rem 0 0;">${name}</p>
  `;
  recentRow.appendChild(div);
}

productCards.forEach((card) => {
  const btn = card.querySelector(".view-btn");
  btn.addEventListener("click", () => {
    addRecentlyViewed(card);
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

// Simple search highlight
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    productCards.forEach((card) => {
      const name = card.dataset.name.toLowerCase();
      card.style.opacity = name.includes(q) || q === "" ? "1" : "0.3";
    });
  });
}
