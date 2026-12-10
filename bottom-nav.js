/* Aaradhya Mart — Shared Bottom Navigation
   Include with: <script src="./bottom-nav.js" defer></script>
*/
(() => {
  "use strict";
  if (window.__aaradhyaBottomNavLoaded) return;
  window.__aaradhyaBottomNavLoaded = true;

  const CART_KEY = "aaradhyaMartCart";
  const NAV_ID = "aaradhyaSharedBottomNav";

  const tabs = [
    { key: "home", label: "Home", href: "index.html", icon: "⌂" },
    { key: "categories", label: "Categories", href: "index.html#shops", icon: "▦" },
    { key: "cart", label: "Cart", href: "cart.html", icon: "🛒" },
    { key: "orders", label: "Orders", href: "my-orders.html", icon: "▤" },
    { key: "support", label: "Support", href: "support.html", icon: "☏" }
  ];

  function pageKey() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (file === "" || file === "index.html") return location.hash === "#shops" ? "categories" : "home";
    if (["fashion.html", "kirana.html", "print.html"].includes(file)) return "categories";
    if (file === "cart.html") return "cart";
    if (["checkout.html", "my-orders.html", "track.html"].includes(file)) return "orders";
    if (["support.html", "about.html", "delivery-policy.html", "delivery-policy-hi.html"].includes(file)) return "support";
    return "";
  }

  function readCartCount() {
    try {
      const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(value)) return 0;
      return value.reduce((sum, item) => sum + Math.max(0, Number(item && item.qty) || 1), 0);
    } catch (_) {
      return 0;
    }
  }

  function updateBadge() {
    const count = readCartCount();
    document.querySelectorAll("[data-am-cart-badge]").forEach(badge => {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.hidden = count === 0;
    });
  }

  function render() {
    if (!document.body || document.getElementById(NAV_ID)) return;

    const nav = document.createElement("nav");
    nav.id = NAV_ID;
    nav.className = "am-bottom-nav";
    nav.setAttribute("aria-label", "Main navigation");

    const active = pageKey();
    tabs.forEach(tab => {
      const link = document.createElement("a");
      link.className = "am-bottom-nav__item" + (active === tab.key ? " is-active" : "");
      link.href = tab.href;
      if (active === tab.key) link.setAttribute("aria-current", "page");

      const icon = document.createElement("span");
      icon.className = "am-bottom-nav__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = tab.icon;

      if (tab.key === "cart") {
        const badge = document.createElement("span");
        badge.className = "am-bottom-nav__badge";
        badge.setAttribute("data-am-cart-badge", "");
        badge.hidden = true;
        icon.appendChild(badge);
      }

      const label = document.createElement("span");
      label.className = "am-bottom-nav__label";
      label.textContent = tab.label;

      link.append(icon, label);
      nav.appendChild(link);
    });

    document.body.appendChild(nav);
    updateBadge();
  }

  function start() {
    render();
    updateBadge();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  window.addEventListener("storage", event => {
    if (!event.key || event.key === CART_KEY) updateBadge();
  });
  window.addEventListener("pageshow", updateBadge);
  window.addEventListener("focus", updateBadge);

  // Other page scripts may dispatch this after changing the cart.
  document.addEventListener("aaradhya:cart-updated", updateBadge);
})();
