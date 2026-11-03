const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const themeToggle = document.querySelector(".theme-toggle");

const setTheme = (isDark) => {
  document.body.classList.toggle("dark-mode", isDark);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.innerHTML = isDark
      ? '<span aria-hidden="true">☀</span> Light mode'
      : '<span aria-hidden="true">☾</span> Dark mode';
  }
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
};

if (themeToggle) {
  setTheme(localStorage.getItem("portfolio-theme") === "dark");
  themeToggle.addEventListener("click", () => {
    setTheme(!document.body.classList.contains("dark-mode"));
  });
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const message = document.querySelector("#message");
    const errors = [];

    if (!name.value.trim()) errors.push("Please enter your name.");
    if (!email.validity.valid)
      errors.push("Please enter a valid email address.");
    if (!message.value.trim()) errors.push("Please add a message.");

    formStatus.textContent = errors.length
      ? errors.join(" ")
      : `Thanks, ${name.value.trim()}! Your message is ready to send.`;
    formStatus.className = errors.length
      ? "form-status form-error"
      : "form-status";
  });
}
