
// =====================================
// NORTHSTAR STUDIO — PROJECT 3
// Interactive Web Elements
// =====================================


// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav__link");

function closeMenu() {
  if (!menuToggle || !mainNav) return;

  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 650) closeMenu();
  });
}


// 2. DARK MODE TOGGLE

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-toggle__icon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const isDark = theme === "dark";

  if (themeIcon) {
    themeIcon.textContent = isDark ? "☀" : "☾";
  }

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

// Load saved theme, otherwise use light mode.
const savedTheme = localStorage.getItem("northstar-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("northstar-theme", newTheme);
  });
}


// 3. PROJECT FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;

      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    workCards.forEach((card) => {
      const category = card.dataset.category;

      const shouldShow =
        selectedCategory === "all" ||
        category === selectedCategory;

      card.hidden = !shouldShow;
    });
  });
});


// 4. SHOW MORE PROJECTS

const showMoreButton = document.querySelector("#show-more-btn");
const extraProjects = document.querySelectorAll(".extra-project");

if (showMoreButton) {
  showMoreButton.addEventListener("click", () => {
    const isExpanded =
      showMoreButton.getAttribute("aria-expanded") === "true";

    extraProjects.forEach((project) => {
      project.hidden = isExpanded;
    });

    showMoreButton.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );

    showMoreButton.textContent = isExpanded
      ? "Show more projects"
      : "Show less";
  });
}
