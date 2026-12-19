const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const navLinks = navigation.querySelectorAll('a[href^="#"]');

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navigation.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", link.getAttribute("href"));
    }
    setMenuOpen(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const noProjectsMessage = document.querySelector(".no-projects");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    projectCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    noProjectsMessage.hidden = visibleCount > 0;
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const lightboxClose = lightbox.querySelector(".lightbox-close");
let lastFocusedImageButton = null;

function openLightbox(button) {
  lastFocusedImageButton = button;
  lightboxImage.src = button.dataset.image;
  lightboxImage.alt = button.dataset.alt;
  lightboxCaption.textContent = button.getAttribute("aria-label").replace("View larger image: ", "");
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.classList.remove("lightbox-open");
  if (lastFocusedImageButton) lastFocusedImageButton.focus();
}

document.querySelectorAll(".project-image-button").forEach((button) => {
  button.addEventListener("click", () => openLightbox(button));
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "Tab") {
    event.preventDefault();
    lightboxClose.focus();
  }
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = [...contactForm.querySelectorAll("input, textarea")];

function getFieldError(field) {
  const value = field.value.trim();
  if (!value) return "Please fill in this field.";
  if (field.name === "name" && value.length < 2) return "Please enter at least 2 characters.";
  if (field.name === "email" && !field.validity.valid) return "Please enter a valid email address.";
  if (field.name === "message" && value.length < 10) return "Please enter at least 10 characters.";
  return "";
}

function validateField(field) {
  const error = getFieldError(field);
  const errorMessage = document.querySelector(`#${field.name}-error`);
  field.setAttribute("aria-invalid", String(Boolean(error)));
  errorMessage.textContent = error;
  return !error;
}

fields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.dataset.touched === "true") validateField(field);
    formStatus.textContent = "";
  });
  field.addEventListener("blur", () => {
    field.dataset.touched = "true";
    validateField(field);
  });
});

contactForm.addEventListener("reset", () => {
  fields.forEach((field) => {
    delete field.dataset.touched;
    field.removeAttribute("aria-invalid");
    document.querySelector(`#${field.name}-error`).textContent = "";
  });
  formStatus.textContent = "";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => {
    field.dataset.touched = "true";
    return !validateField(field);
  });
  if (invalidFields.length) {
    formStatus.textContent = "Please correct the highlighted fields.";
    invalidFields[0].focus();
    return;
  }

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  contactForm.reset();
  formStatus.textContent = "Message prepared—finish sending it in your email app.";
  window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
