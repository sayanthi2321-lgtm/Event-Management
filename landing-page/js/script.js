// Cache frequently used elements once the DOM is ready.
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a, .footer-links a, .logo");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const fadeElements = document.querySelectorAll(".section-fade");

// Sticky navbar styling updates after the visitor scrolls away from the top.
function handleStickyHeader() {
  header.classList.toggle("is-sticky", window.scrollY > 16);
}

window.addEventListener("scroll", handleStickyHeader);
handleStickyHeader();

// Mobile hamburger menu toggle with accessible expanded state.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Smooth scroll to local sections and close the mobile menu after selection.
navItems.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (href && href.startsWith("#")) {
      event.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: "smooth" });
      navLinks.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// Utility helpers for contact form validation.
function showError(input, message) {
  const formGroup = input.closest(".form-group");
  const errorMessage = formGroup.querySelector(".error-message");

  formGroup.classList.add("has-error");
  errorMessage.textContent = message;
}

function clearError(input) {
  const formGroup = input.closest(".form-group");
  const errorMessage = formGroup.querySelector(".error-message");

  formGroup.classList.remove("has-error");
  errorMessage.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate empty fields and email format, then display success feedback.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.elements.name;
  const email = contactForm.elements.email;
  const eventType = contactForm.elements.eventType;
  const message = contactForm.elements.message;
  let isValid = true;

  [name, email, eventType, message].forEach((input) => {
    if (!input.value.trim()) {
      showError(input, "This field is required.");
      isValid = false;
    } else {
      clearError(input);
    }
  });

  if (email.value.trim() && !isValidEmail(email.value.trim())) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  }

  if (!isValid) {
    formStatus.textContent = "Please fix the highlighted fields.";
    formStatus.style.color = "var(--color-error)";
    return;
  }

  formStatus.textContent = "Thank you. Your inquiry has been sent successfully.";
  formStatus.style.color = "var(--color-success)";
  contactForm.reset();
});

// Remove field errors as users correct their input.
contactForm.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("input", () => {
    clearError(input);
    formStatus.textContent = "";
  });
});

// IntersectionObserver powers subtle fade-in animation on scroll.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

fadeElements.forEach((element) => observer.observe(element));
