/* Aaradhya Mart — Responsive Bottom Navigation
   Replace the existing bottom-nav.js in the GitHub repository root with this file.
*/
(() => {
  "use strict";

  const CART_KEY = "aaradhyaMartCart";
  const NAV_ID = "aaradhyaMobileBottomNav";

  const links = [
    { id: "home", label: "Home", href: "index.html", icon: "⌂" },
    { id: "categories", label: "Categories", href: "index.html#shops", icon: "▦" },
    { id: "cart", label: "Cart", href: "cart.html", icon: "🛒" },
    { id: "orders", label: "My Orders", href: "my-orders.html", icon: "▤" },
    { id: "support", label: "Support", href: "support.html", icon: "☏" }
  ];

  function currentPage() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();

    if (file === "index.html" || file === "") {
      return location.hash === "#shops" ? "categories" : "home";
    }
    if (["fashion.html", "kirana.html", "print.html"].includes(file)) return "categories";
    if (file === "cart.html") return "cart";
    if (["my-orders.html", "track.html"].includes(file)) return "orders";
    if (["support.html", "about.html", "delivery-policy.html", "delivery-policy-hi.html"].includes(file)) return "support";

    return "";
  }

  function cartCount() {
    try {
      const items = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(items)) return 0;
      return items.reduce((sum, item) => sum + Math.max(0, Number(item && item.qty) || 1), 0);
    } catch (_) {
      return 0;
    }
  }

  function render() {
    // Remove an earlier copy created by this script, if any.
    document.getElementById(NAV_ID)?.remove();

    const active = currentPage();
    const nav = document.createElement("nav");
    nav.id = NAV_ID;
    nav.className = "am-bottom-nav";
    nav.setAttribute("aria-label", "Mobile navigation");

    nav.innerHTML = links.map(item => {
      const selected = item.id === active;
      const count = item.id === "cart" ? cartCount() : 0;
      return `
        <a class="am-bottom-nav__item${selected ? " is-active" : ""}"
           href="${item.href}"${selected ? ' aria-current="page"' : ""}>
          <span class="am-bottom-nav__icon" aria-hidden="true">
            ${item.icon}
            ${item.id === "cart" ? `<span class="am-bottom-nav__badge" data-am-cart-count${count ? "" : " hidden"}>${count > 99 ? "99+" : count}</span>` : ""}
          </span>
          <span class="am-bottom-nav__label">${item.label}</span>
        </a>`;
    }).join("");

    document.body.appendChild(nav);
  }

  function updateCount() {
    const count = cartCount();
    document.querySelectorAll("[data-am-cart-count]").forEach(badge => {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.hidden = count === 0;
    });
  }

  function start() {
    if (!document.body) return;
    render();
    updateCount();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  window.addEventListener("storage", event => {
    if (!event.key || event.key === CART_KEY) updateCount();
  });
  window.addEventListener("pageshow", updateCount);
  document.addEventListener("aaradhya:cart-updated", updateCount);
})();
