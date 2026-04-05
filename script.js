const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (navToggle && primaryNav) {
  const setNavState = (isOpen) => {
    primaryNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = !primaryNav.classList.contains("is-open");
    setNavState(isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavState(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      setNavState(false);
    }
  });
}

const bookingForms = document.querySelectorAll('form[action*="formspree.io"]');

bookingForms.forEach((form) => {
  const status = form.querySelector(".form-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const defaultButtonLabel = submitButton ? submitButton.textContent : "";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!status || !submitButton) {
      form.submit();
      return;
    }

    status.textContent = "Sending your request...";
    status.classList.remove("is-success", "is-error");
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        status.textContent = "Thanks. Your appointment request has been sent successfully.";
        status.classList.add("is-success");
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        const errorMessage = data && Object.hasOwn(data, "errors")
          ? data.errors.map((error) => error.message).join(", ")
          : "Sorry, there was a problem sending your request. Please try again.";

        status.textContent = errorMessage;
        status.classList.add("is-error");
      }
    } catch (error) {
      status.textContent = "Sorry, there was a network problem. Please try again.";
      status.classList.add("is-error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = defaultButtonLabel;
    }
  });
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
