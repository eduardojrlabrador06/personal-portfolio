/* Navigation, video controls, and scroll animations. */
"use strict";

const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  primaryNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const danceVideo = document.querySelector("#danceVideo");
const videoToggle = document.querySelector("#videoToggle");

if (danceVideo && videoToggle) {
  videoToggle.addEventListener("click", () => {
    danceVideo.muted = !danceVideo.muted;
    videoToggle.textContent = danceVideo.muted ? "Unmute" : "Mute";
    videoToggle.setAttribute("aria-label", danceVideo.muted ? "Unmute dancing video" : "Mute dancing video");
    videoToggle.setAttribute("aria-pressed", String(!danceVideo.muted));
  });
}

if (window.AOS) {
  AOS.init({
    duration: 700,
    once: true,
    offset: 70,
    disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  });
}


// Contact form: prepares a message in the visitor's default email application.
// Replace CONTACT_EMAIL with the email address you want visitors to use.
const contactForm = document.querySelector("#contactForm");
const contactStatus = document.querySelector("#contactStatus");
const CONTACT_EMAIL = "eduardojrlabrador06@gmail.com";

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (CONTACT_EMAIL === "eduardojrlabrador06@gmail.com") {
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const body = `Name: ${name}\nReply email: ${senderEmail}\n\n${message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    if (contactStatus) {
      contactStatus.textContent = "Your email application should open with the message prepared. Review it and press Send.";
    }
  });
}
