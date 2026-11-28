const SITE_CONFIG = {
  WHATSAPP_NUMBER: "+5521997224987",
  EMAIL: "contato@m2solucoes.online",
  NOME_EMPRESA: "M2 Soluções com IA",
  WHATSAPP_MESSAGE: "Olá! Quero uma solução com IA para meu negócio.",
};

const normalizedWhatsAppNumber = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "");
const whatsappUrl = `https://wa.me/${normalizedWhatsAppNumber}?text=${encodeURIComponent(
  SITE_CONFIG.WHATSAPP_MESSAGE,
)}`;

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-email-link]").forEach((link) => {
  link.href = `mailto:${SITE_CONFIG.EMAIL}`;
  link.textContent = SITE_CONFIG.EMAIL;
});

const yearElement = document.querySelector("[data-current-year]");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const navToggle = document.querySelector("[data-nav-toggle]");
const navPanel = document.querySelector("[data-nav-panel]");

if (navToggle && navPanel) {
  const nav = navToggle.closest("nav");
  const desktopLayout = window.matchMedia("(min-width: 881px)");

  function setMenuOpen(isOpen) {
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  navToggle.addEventListener("click", () => {
    setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  navPanel.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    const section = link && document.getElementById(link.hash.slice(1));
    if (!section || desktopLayout.matches) return;

    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
    setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      navToggle.focus();
    }
  });

  nav.addEventListener("focusout", (event) => {
    if (!nav.contains(event.relatedTarget)) setMenuOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) setMenuOpen(false);
  });

  desktopLayout.addEventListener("change", () => {
    if (!desktopLayout.matches && navPanel.contains(document.activeElement)) navToggle.focus();
    setMenuOpen(false);
  });
  nav.classList.add("nav-enhanced");
}
