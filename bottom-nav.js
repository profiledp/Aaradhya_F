/* Aaradhya Mart — mobile bottom navigation. No Firebase dependencies. */
(() => {
  "use strict";
  const CART_KEY = "aaradhyaMartCart";
  const links = [
    { id: "home", label: "Home", href: "index.html", icon: "⌂" },
    { id: "categories", label: "Categories", href: "index.html#shops", icon: "▦" },
    { id: "cart", label: "Cart", href: "cart.html", icon: "🛒" },
    { id: "orders", label: "My Orders", href: "my-orders.html", icon: "▣" },
    { id: "account", label: "Support", href: "support.html", icon: "☻" }
  ];

  function currentPage() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (!file || file === "index.html") return location.hash === "#shops" ? "categories" : "home";
    if (file === "fashion.html" || file === "kirana.html" || file === "print.html") return "categories";
    if (file === "cart.html") return "cart";
    if (file === "my-orders.html" || file === "track.html") return "orders";
    if (file === "support.html" || file === "about.html" || file === "delivery-policy.html" || file === "delivery-policy-hi.html") return "account";
    return "";
  }

  function getCartCount() {
    try {
      const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(cart)) return 0;
      return cart.reduce((sum, item) => sum + Math.max(0, Number(item?.qty) || 1), 0);
    } catch (_) { return 0; }
  }

  function render() {
    if (document.querySelector(".am-bottom-nav")) return;
    const active = currentPage();
    const nav = document.createElement("nav");
    nav.className = "am-bottom-nav";
    nav.setAttribute("aria-label", "Main navigation");
    nav.innerHTML = links.map(item => {
      const isActive = item.id === active;
      const count = item.id === "cart" ? getCartCount() : 0;
      return `<a class="am-bottom-nav__item${isActive ? " is-active" : ""}" href="${item.href}"${isActive ? ' aria-current="page"' : ""}>
        <span class="am-bottom-nav__icon" aria-hidden="true">${item.icon}${item.id === "cart" ? `<span class="am-bottom-nav__badge" data-am-cart-count${count ? "" : " hidden"}>${count}</span>` : ""}</span>
        <span class="am-bottom-nav__label">${item.label}</span>
      </a>`;
    }).join("");
    document.body.appendChild(nav);
    updateCartCount();
  }

  function updateCartCount() {
    const count = getCartCount();
    document.querySelectorAll("[data-am-cart-count]").forEach(badge => {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.hidden = count === 0;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render, { once: true });
  else render();
  window.addEventListener("storage", event => { if (!event.key || event.key === CART_KEY) updateCartCount(); });
  window.addEventListener("pageshow", updateCartCount);
  // Existing cart code can dispatch this event after in-page quantity changes.
  document.addEventListener("aaradhya:cart-updated", updateCartCount);
})();
