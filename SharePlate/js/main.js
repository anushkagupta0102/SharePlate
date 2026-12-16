document.addEventListener("DOMContentLoaded", () => {
  initializeDemoData();
  setActiveNavigation();
  setupMobileNavigation();
});
function setActiveNavigation() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === page) link.classList.add("active");
  });
}
function setupMobileNavigation() {
  const toggle = document.querySelector(".menu-toggle"),
    links = document.querySelector(".nav-links");
  if (toggle && links)
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
}
function showToast(message, type = "success") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "error" : ""}`;
  toast.textContent = message;
  wrap.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}
function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}
function escapeHTML(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
function foodCard(food) {
  const sold = Number(food.quantity) <= 0;
  return `<article class="food-card"><img src="${escapeHTML(food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900")}" alt="${escapeHTML(food.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900'"><div class="food-card-body"><div class="food-card-top"><div><h3>${escapeHTML(food.name)}</h3><p>${escapeHTML(food.donor)}</p></div><span class="pill">${escapeHTML(food.category)}</span></div><div class="food-meta"><span>🍽 ${food.quantity} ${escapeHTML(food.unit)}</span><span>📍 ${escapeHTML(food.location)}</span></div><div class="food-meta"><span>⏰ Until ${formatDate(food.deadline)}</span></div><div class="food-card-actions"><button class="btn btn-outline btn-sm" data-details="${escapeHTML(food.id)}">View details</button><button class="btn btn-primary btn-sm" data-reserve="${escapeHTML(food.id)}" ${sold ? "disabled" : ""}>${sold ? "Unavailable" : "Reserve"}</button></div></div></article>`;
}
function openModal(content) {
  const backdrop = document.getElementById("modalBackdrop");
  if (!backdrop) return;
  backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${content}<button class="modal-close" aria-label="Close">×</button></div>`;
  backdrop.classList.add("open");
  backdrop.querySelector(".modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener(
    "click",
    (e) => {
      if (e.target === backdrop) closeModal();
    },
    { once: true },
  );
}
function closeModal() {
  const backdrop = document.getElementById("modalBackdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    backdrop.innerHTML = "";
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
