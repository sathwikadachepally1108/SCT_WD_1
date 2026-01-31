const header = document.querySelector("header");
const backToTopButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  if (backToTopButton) {
    backToTopButton.style.display = window.pageYOffset > 100 ? "block" : "none";
  }

  const sections = document.querySelectorAll("section");
  const navLi = document.querySelectorAll("nav ul li");
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 60) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((li) => {
    li.classList.remove("active");
    const a = li.querySelector("a");
    if (a && a.getAttribute("href").substring(1) === current) {
      li.classList.add("active");
    }
  });
});

document.querySelectorAll("nav a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

if (menuIcon && navLinks) {
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

const darkModeCheckbox = document.querySelector("#dark-mode-checkbox");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    if (darkModeCheckbox) darkModeCheckbox.checked = true;
  } else {
    document.body.classList.remove("dark-mode");
    if (darkModeCheckbox) darkModeCheckbox.checked = false;
  }
}

// Initialize theme from localStorage; default to dark
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme("dark");
  localStorage.setItem("theme", "dark");
}

if (darkModeCheckbox) {
  darkModeCheckbox.addEventListener("change", (e) => {
    const newTheme = e.target.checked ? "dark" : "light";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

const themeColorPicker = document.querySelector("#theme-color-picker");
if (themeColorPicker) {
  themeColorPicker.addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--primary-color", e.target.value);
  });
}

const printButton = document.querySelector("#print-button");
if (printButton) {
  printButton.addEventListener("click", () => {
    window.print();
  });
}
