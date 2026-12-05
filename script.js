"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open navigation" : "Close navigation";
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && !event.target.matches(".nav-cta")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".sr-only").textContent = "Open navigation";
      siteNav.classList.remove("is-open");
    }
  });
}

const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(enquiryForm);
    const name = String(formData.get("name")).trim();
    const phone = String(formData.get("phone")).trim();
    const interest = String(formData.get("interest")).trim();
    const message = String(formData.get("message") || "").trim();
    const lines = [
      "Hello Perfect Glow Cosmetics Training Hub,",
      "",
      "I'd like to enquire about: " + interest,
      "Name: " + name,
      "My WhatsApp number: " + phone
    ];

    if (message) lines.push("Message: " + message);
    lines.push("", "I saw the online training information.");

    const whatsappUrl = "https://wa.me/27769638977?text=" + encodeURIComponent(lines.join("\n"));
    const openedWindow = window.open(whatsappUrl, "_blank");

    if (openedWindow) {
      openedWindow.opener = null;
      formStatus.textContent = "WhatsApp opened with your details. Review your message and press Send when you're ready.";
    } else {
      formStatus.innerHTML = "Your message is ready. <a href=\"" + whatsappUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Open WhatsApp to review and send it</a>.";
      formStatus.focus();
    }
  });
}
