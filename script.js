const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const whatsappMessage = encodeURIComponent(
      `Appointment request for Samaira Health Care Clinic.\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
    );

    formStatus.textContent = "Redirecting you to WhatsApp to confirm your appointment request...";
    window.open(`https://wa.me/918660931189?text=${whatsappMessage}`, "_blank", "noopener");
    bookingForm.reset();
  });
}
