/* Aaradhya Mart — shared responsive hamburger navigation
   Add <script src="./site-menu.js" defer></script> to each public HTML page.
   This file only adds navigation UI; it does not modify cart, Firebase, checkout or order logic.
*/
(() => {
  "use strict";

  if (window.__aaradhyaSiteMenuLoaded) return;
  window.__aaradhyaSiteMenuLoaded = true;

  const menuItems = [
    { label: "Home", href: "index.html", icon: "⌂", group: "MAIN" },
    { label: "Aaradhya Fashion", href: "fashion.html", icon: "👕", group: "SHOP" },
    { label: "Aaradhya Kirana", href: "kirana.html", icon: "🛒", group: "SHOP" },
    { label: "A-Print", href: "print.html", icon: "🖨️", group: "SHOP" },
    { label: "Shopping Cart", href: "cart.html", icon: "🛍️", group: "ORDERS" },
    { label: "Checkout", href: "checkout.html", icon: "✓", group: "ORDERS" },
    { label: "My Orders", href: "my-orders.html", icon: "📦", group: "ORDERS" },
    { label: "Track Order", href: "track.html", icon: "🚚", group: "ORDERS" },
    { label: "Delivery Policy", href: "delivery-policy.html", icon: "📍", group: "HELP" },
    { label: "About Us", href: "about.html", icon: "ℹ️", group: "HELP" },
    { label: "Customer Support", href: "support.html", icon: "💬", group: "HELP" }
  ];

  const css = `
  .am-menu-trigger{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:42px;padding:0 14px;border:1px solid #d9dfE7;border-radius:9px;background:#10243b;color:#fff;font:700 13px Arial,sans-serif;cursor:pointer;box-shadow:0 3px 10px rgba(16,36,59,.12);white-space:nowrap}
  .am-menu-trigger:hover{background:#1b3859}
  .am-menu-trigger:focus-visible,.am-menu-close:focus-visible,.am-menu-link:focus-visible{outline:3px solid #d6b879;outline-offset:3px}
  .am-menu-trigger-icon{display:grid;gap:4px;width:18px}
  .am-menu-trigger-icon i{display:block;width:18px;height:2px;border-radius:3px;background:currentColor;transition:transform .2s,opacity .2s}
  .am-menu-trigger[aria-expanded="true"] .am-menu-trigger-icon i:first-child{transform:translateY(6px) rotate(45deg)}
  .am-menu-trigger[aria-expanded="true"] .am-menu-trigger-icon i:nth-child(2){opacity:0}
  .am-menu-trigger[aria-expanded="true"] .am-menu-trigger-icon i:last-child{transform:translateY(-6px) rotate(-45deg)}
  .am-menu-backdrop{position:fixed;inset:0;background:rgba(5,15,28,.52);backdrop-filter:blur(2px);z-index:100000;opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s}
  .am-menu-backdrop.is-open{opacity:1;visibility:visible}
  .am-menu-panel{position:absolute;top:0;right:0;width:min(390px,88vw);height:100%;height:100dvh;overflow-y:auto;background:#fff;color:#10243b;box-shadow:-16px 0 50px rgba(0,0,0,.2);transform:translateX(102%);transition:transform .25s ease;padding:0 18px 28px;box-sizing:border-box}
  .am-menu-backdrop.is-open .am-menu-panel{transform:translateX(0)}
  .am-menu-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:22px 2px 18px;border-bottom:1px solid #e8edf2;position:sticky;top:0;background:#fff;z-index:2}
  .am-menu-brand{display:flex;align-items:center;gap:11px;min-width:0}
  .am-menu-mark{width:43px;height:43px;border-radius:12px;background:#10243b;color:#e4c98d;border:1px solid #c5a36b;display:grid;place-items:center;font:700 17px Georgia,serif;flex:none}
  .am-menu-brand strong{display:block;font:700 14px Georgia,serif;letter-spacing:.7px}
  .am-menu-brand small{display:block;margin-top:4px;color:#8a7652;font:9px Arial,sans-serif;letter-spacing:1.4px}
  .am-menu-close{width:38px;height:38px;border:1px solid #e1e6ec;border-radius:50%;background:#f8fafc;color:#10243b;font-size:25px;line-height:1;cursor:pointer}
  .am-menu-section{padding:18px 0 4px}
  .am-menu-section-title{margin:0 0 9px 5px;color:#9a8358;font:700 10px Arial,sans-serif;letter-spacing:1.5px}
  .am-menu-link{display:flex;align-items:center;gap:13px;min-height:47px;padding:8px 11px;margin:3px 0;border-radius:10px;color:#24364a;text-decoration:none;font:600 13px Arial,sans-serif;box-sizing:border-box;transition:background .15s,color .15s}
  .am-menu-link:hover{background:#f4f6f8;color:#10243b}
  .am-menu-link.is-current{background:#edf2f7;color:#10243b;box-shadow:inset 3px 0 #c5a36b}
  .am-menu-link-icon{width:30px;height:30px;border-radius:9px;background:#f3f5f7;display:grid;place-items:center;font-size:16px;flex:none}
  .am-menu-link.is-current .am-menu-link-icon{background:#10243b;color:#fff}
  .am-menu-footer{margin-top:20px;padding:15px;border-radius:12px;background:#10243b;color:#fff;font:12px/1.6 Arial,sans-serif}
  .am-menu-footer strong{color:#e4c98d}
  body.am-menu-locked{overflow:hidden}
  @media(max-width:640px){.am-menu-trigger{min-height:40px;padding:0 11px;font-size:12px}.am-menu-trigger-label{display:none}.am-menu-trigger-icon{width:19px}}
  @media(prefers-reduced-motion:reduce){.am-menu-backdrop,.am-menu-panel,.am-menu-trigger-icon i{transition:none}}
  `;

  function currentFile() {
    return (location.pathname.split("/").pop() || "index.html").toLowerCase();
  }

  function buildMenu() {
    if (!document.body || document.getElementById("amSiteMenuBackdrop")) return;

    const style = document.createElement("style");
    style.id = "amSiteMenuStyles";
    style.textContent = css;
    document.head.appendChild(style);

    const header = document.querySelector(".site-header") || document.querySelector("header");
    if (header) {
      const actions = header.querySelector(".header-actions") || header;
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "am-menu-trigger";
      trigger.id = "amMenuTrigger";
      trigger.setAttribute("aria-label", "Open navigation menu");
      trigger.setAttribute("aria-controls", "amSiteMenuBackdrop");
      trigger.setAttribute("aria-expanded", "false");
      trigger.innerHTML = '<span class="am-menu-trigger-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="am-menu-trigger-label">Menu</span>';
      actions.appendChild(trigger);
    }

    const backdrop = document.createElement("div");
    backdrop.className = "am-menu-backdrop";
    backdrop.id = "amSiteMenuBackdrop";
    backdrop.innerHTML = `
      <aside class="am-menu-panel" role="dialog" aria-modal="true" aria-label="Aaradhya Mart navigation">
        <div class="am-menu-head">
          <div class="am-menu-brand">
            <span class="am-menu-mark">AM</span>
            <span><strong>AARADHYA MART</strong><small>YOUR EVERYDAY STORE</small></span>
          </div>
          <button class="am-menu-close" type="button" aria-label="Close navigation menu">×</button>
        </div>
        <nav class="am-menu-links" aria-label="Main menu"></nav>
        <div class="am-menu-footer"><strong>Serving Bongariya Bazar & nearby villages</strong><br>Fashion · Kirana · Custom Printing</div>
      </aside>`;
    document.body.appendChild(backdrop);

    const nav = backdrop.querySelector(".am-menu-links");
    const activeFile = currentFile();
    let lastFocused = null;

    const groups = [...new Set(menuItems.map(item => item.group))];
    groups.forEach(group => {
      const section = document.createElement("section");
      section.className = "am-menu-section";
      const title = document.createElement("h2");
      title.className = "am-menu-section-title";
      title.textContent = group;
      section.appendChild(title);

      menuItems.filter(item => item.group === group).forEach(item => {
        const link = document.createElement("a");
        link.className = "am-menu-link";
        link.href = item.href;
        const targetFile = item.href.split("#")[0].toLowerCase();
        const isCurrent = targetFile === activeFile ||
          (activeFile === "" && targetFile === "index.html");
        if (isCurrent) {
          link.classList.add("is-current");
          link.setAttribute("aria-current", "page");
        }
        const icon = document.createElement("span");
        icon.className = "am-menu-link-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = item.icon;
        const label = document.createElement("span");
        label.textContent = item.label;
        link.append(icon, label);
        section.appendChild(link);
      });
      nav.appendChild(section);
    });

    const trigger = document.getElementById("amMenuTrigger");
    const closeButton = backdrop.querySelector(".am-menu-close");

    function openMenu() {
      lastFocused = document.activeElement;
      backdrop.classList.add("is-open");
      document.body.classList.add("am-menu-locked");
      trigger?.setAttribute("aria-expanded", "true");
      trigger?.setAttribute("aria-label", "Close navigation menu");
      closeButton.focus();
    }

    function closeMenu() {
      backdrop.classList.remove("is-open");
      document.body.classList.remove("am-menu-locked");
      trigger?.setAttribute("aria-expanded", "false");
      trigger?.setAttribute("aria-label", "Open navigation menu");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    trigger?.addEventListener("click", () => {
      backdrop.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    closeButton.addEventListener("click", closeMenu);
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && backdrop.classList.contains("is-open")) closeMenu();
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildMenu, { once: true });
  } else {
    buildMenu();
  }
})();
