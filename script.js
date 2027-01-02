document.documentElement.classList.add("js");

const yearLabel = document.querySelector("#current-year");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (yearLabel) {
  yearLabel.textContent = String(new Date().getFullYear());
}

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(".about, .skills-heading, .skills-list, .projects-heading, .project-copy, .experience-heading, .timeline-card, .certifications-heading, .certifications-grid, .contact-heading, .contact-form")
    .forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
}

const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    if (formNote) {
      formNote.textContent = "Opening Gmail with your message ready to send.";
    }

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=jalandharmandra2@gmail.com&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer",
    );
  });
}
