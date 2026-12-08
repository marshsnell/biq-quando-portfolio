const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];

function setMenuState(isOpen) {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  primaryNav.classList.toggle("is-open", isOpen);
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 640) {
      setMenuState(false);
    }
  });
}

const copyEmailBtn = document.getElementById("copy-email-btn");
const contactEmail = document.getElementById("contact-email");

if (copyEmailBtn && contactEmail) {
  copyEmailBtn.addEventListener("click", async () => {
    const emailText = contactEmail.textContent.trim();
    try {
      await navigator.clipboard.writeText(emailText);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = "hello@biqquando.dev";
    }
  });
}

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function setFormStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.className = "form-status";
  if (type) {
    formStatus.classList.add(is-$ );
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const scopeInput = document.getElementById("project-scope");
    const messageInput = document.getElementById("project-message");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const scope = scopeInput ? scopeInput.value : "General Inquiry";
    const message = messageInput ? messageInput.value.trim() : "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setFormStatus("Please enter your name.", "error");
      nameInput?.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      setFormStatus("Please enter a valid email address.", "error");
      emailInput?.focus();
      return;
    }

    if (message.length < 10) {
      setFormStatus("Please add a short project note (at least 10 characters).", "error");
      messageInput?.focus();
      return;
    }

   setFormStatus(
     )
    contactForm.reset();
  });
}
