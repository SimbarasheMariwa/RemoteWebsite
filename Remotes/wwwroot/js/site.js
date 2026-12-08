const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#site-menu");

if (menuToggle && siteMenu) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    siteMenu.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    siteMenu.classList.toggle("is-open", !isExpanded);
  });

  siteMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const currentPathname = window.location.pathname;
const currentPath = currentPathname.endsWith("/") ? currentPathname.slice(0, -1) || "/" : currentPathname;
document.querySelectorAll(".nav-menu a").forEach((link) => {
  const pathname = new URL(link.href, window.location.origin).pathname;
  const linkPath = pathname.endsWith("/") ? pathname.slice(0, -1) || "/" : pathname;
  if (linkPath === currentPath) {
    link.setAttribute("aria-current", "page");
  }
});

document.querySelectorAll(".copyright-year").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

document.querySelectorAll("img[data-image-fallback]").forEach((image) => {
  image.addEventListener("error", () => image.remove(), { once: true });
  if (image.complete && image.naturalWidth === 0) {
    image.remove();
  }
});
