import { projects } from "./projects/index.js";

let currentFilter = "all";
let showAll = false;
const INITIAL_LIMIT = 4;

const projectListEl = document.getElementById("projectList");
const toggleBtn = document.getElementById("toggleProjectsBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjects() {
  const filtered = currentFilter === "all"
    ? projects
    : projects.filter(p => p.categories.includes(currentFilter));

  const visibleProjects = showAll ? filtered : filtered.slice(0, INITIAL_LIMIT);

  projectListEl.innerHTML = visibleProjects.map(project => `
    <article class="project-card ${project.tint}" style="--project-accent: ${project.accentColor || "#EA9300"};">
      <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <ul class="pill-list">
          ${project.tags.map(tag => `<li>${tag}</li>`).join("")}
        </ul>
        <a href="${project.link}" class="btn btn-primary project-cta">
          Lihat Proyek <span aria-hidden="true">→</span>
        </a>
      </div>
      <div class="project-media">
        ${
          project.image
            ? `<img src="${project.image}" alt="${project.title}" class="mockup-img" />`
            : `<div class="mockup-box">${project.previewLabel}</div>`
        }
      </div>
    </article>
  `).join("");

  if (filtered.length <= INITIAL_LIMIT) {
    toggleBtn.style.display = "none";
  } else {
    toggleBtn.style.display = "inline-flex";
    toggleBtn.textContent = showAll ? "Tampilkan Lebih Sedikit ↑" : `Tampilkan Semua Proyek (${filtered.length}) ↓`;
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    showAll = false;
    renderProjects();
  });
});

toggleBtn.addEventListener("click", () => {
  showAll = !showAll;
  renderProjects();
});

// Toggle Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

renderProjects();