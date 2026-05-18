const projectsGrid = document.getElementById("projectsGrid");
const projectCount = document.getElementById("projectCount");
const projectModal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");
const navToggle = document.getElementById("navToggle");
const siteHeader = document.querySelector(".site-header");

function renderProjects() {
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <img class="project-thumb" src="${project.image}" alt="${project.title} preview" />
          <div class="project-body">
            <p class="project-meta">${project.category}</p>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tools">
              ${project.tools.map((tool) => `<span>${tool}</span>`).join("")}
            </div>
            <button class="project-link" data-project-id="${project.id}" type="button">
              View Details
            </button>
          </div>
        </article>
      `
    )
    .join("");

  projectCount.textContent = `${projects.length} Project${projects.length === 1 ? "" : "s"}`;
}

function openProjectModal(projectId) {
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return;
  }

  modalContent.innerHTML = `
    <img src="${project.image}" alt="${project.title} detail preview" />
    <p class="eyebrow">${project.category}</p>
    <h3>${project.title}</h3>
    <p>${project.details}</p>
    <div class="modal-tools">
      ${project.tools.map((tool) => `<span>${tool}</span>`).join("")}
    </div>
  `;

  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function handleProjectClick(event) {
  const trigger = event.target.closest("[data-project-id]");

  if (!trigger) {
    return;
  }

  openProjectModal(trigger.dataset.projectId);
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function setupMobileNav() {
  navToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      siteHeader.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

renderProjects();
setupRevealAnimations();
setupMobileNav();

projectsGrid.addEventListener("click", handleProjectClick);
modalClose.addEventListener("click", closeProjectModal);
modalBackdrop.addEventListener("click", closeProjectModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectModal.classList.contains("is-open")) {
    closeProjectModal();
  }
});
