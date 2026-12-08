// Global UI, Cart, Header/Footer injection, and Interactive Helpers
(function () {
  const DATA = window.SITE_DATA;
  const CART_KEY = "devgad_ratna_cart";
  const COOKIE_KEY = "devgad_ratna_cookie_ok";

  window.getCart = function () {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {
      return [];
    }
  };

  window.saveCart = function (cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.updateCartBadge();
  };

  window.addToCart = function (productId, variantLabel, price, qty = 1) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product || !product.inStock) return;
    const cart = window.getCart();
    const key = `${productId}__${variantLabel || product.size}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        id: product.id,
        slug: product.slug,
        name: product.name,
        variant: variantLabel || product.size,
        price: price || product.salePrice || product.price,
        image: product.image,
        qty
      });
    }
    window.saveCart(cart);
    showToast(`${product.name} added to cart`);
  };

  window.updateCartBadge = function () {
    const count = window.getCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = count;
    });
  };

  function showToast(msg) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.style.cssText =
        "position:fixed;bottom:5rem;right:1.25rem;background:#15803D;color:#fff;padding:0.75rem 1.25rem;border-radius:8px;font-weight:600;z-index:200;box-shadow:0 4px 16px rgba(0,0,0,0.2);transition:opacity 0.2s;";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    clearTimeout(toast._t);
    toast._t = setTimeout(() => (toast.style.opacity = "0"), 2500);
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const path = window.location.pathname;
    const navItems = [
      { href: "/", label: "Home" },
      { href: "/about/", label: "About" },
      { href: "/our-products/", label: "Our Products" },
      { href: "/size-guide/", label: "Size Guide" },
      { href: "/faq/", label: "FAQ" },
      { href: "/blog/", label: "Blog" },
      { href: "/contact/", label: "Contact" }
    ];
    const linksHtml = navItems
      .map(
        (n) =>
          `<li><a href="${n.href}" ${path === n.href ? 'aria-current="page"' : ""}>${n.label}</a></li>`
      )
      .join("");

    header.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to content</a>
      <div class="site-header">
        <div class="container header-inner">
          <a href="/" class="brand-logo" aria-label="${DATA.brand.name} Home">
            🥭 <span>${DATA.brand.name}</span>
          </a>
          <nav aria-label="Main navigation">
            <ul class="nav-links">${linksHtml}</ul>
          </nav>
          <div class="header-actions">
            <a href="${DATA.brand.phoneHref}" class="header-phone">${DATA.brand.phone}</a>
            <a href="/cart/" class="icon-btn" aria-label="Shopping Cart">
              🛒 <span class="cart-badge" data-cart-count>0</span>
            </a>
            <a href="/my-account/" class="icon-btn" aria-label="My Account">Account</a>
            <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false" id="menu-toggle-btn">☰</button>
          </div>
        </div>
        <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
          ${navItems.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
          <a href="${DATA.brand.phoneHref}">Call: ${DATA.brand.phone}</a>
        </nav>
      </div>
    `;

    const btn = document.getElementById("menu-toggle-btn");
    const mNav = document.getElementById("mobile-nav");
    btn?.addEventListener("click", () => {
      const open = mNav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3>${DATA.brand.name}</h3>
              <p style="font-size:0.9rem;color:#D6D3D1;">${DATA.brand.tagline}. Direct from 42 partner orchards in Devgad, Sindhudurg since ${DATA.brand.foundedYear}.</p>
              <div style="display:flex;gap:0.75rem;margin-top:1rem;">
                <a href="${DATA.brand.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>
                <a href="${DATA.brand.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
                <a href="${DATA.brand.social.youtube}" target="_blank" rel="noopener" aria-label="YouTube">YouTube</a>
              </div>
            </div>
            <div>
              <h3>Useful Links</h3>
              <ul class="footer-links">
                <li><a href="/delivery-information/">Delivery Information</a></li>
                <li><a href="/privacy-policy/">Privacy Policy</a></li>
                <li><a href="/terms-conditions/">Terms &amp; Conditions</a></li>
                <li><a href="/refund-policy/">Refund, Return &amp; Cancellation</a></li>
              </ul>
            </div>
            <div>
              <h3>Other Links</h3>
              <ul class="footer-links">
                <li><a href="/size-guide/">Size &amp; Grade Guide</a></li>
                <li><a href="/faq/">FAQ</a></li>
                <li><a href="/blog/">Blog</a></li>
                <li><a href="/about/">About Us</a></li>
              </ul>
            </div>
            <div>
              <h3>Account</h3>
              <ul class="footer-links">
                <li><a href="/my-account/">My Account</a></li>
                <li><a href="/cart/">Cart</a></li>
                <li><a href="/checkout/">Checkout</a></li>
                <li><a href="/contact/">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            &copy; ${year} ${DATA.brand.name}. All rights reserved. | GI-Tagged Devgad Alphonso Mangoes
          </div>
        </div>
      </footer>
      <div class="floating-actions">
        <a href="https://wa.me/${DATA.brand.whatsapp}" target="_blank" rel="noopener" class="float-btn float-wa" aria-label="Chat on WhatsApp">WA</a>
        <button type="button" class="float-btn float-top" aria-label="Scroll to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>
      </div>
    `;
  }

  function renderCookieBanner() {
    if (localStorage.getItem(COOKIE_KEY)) return;
    const banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML = `
      <span style="font-size:0.875rem;">We use cookies for cart functionality and site analytics. Read our <a href="/privacy-policy/">Privacy Policy</a>.</span>
      <button type="button" class="btn btn-primary btn-sm" id="accept-cookies">Accept</button>
    `;
    document.body.appendChild(banner);
    document.getElementById("accept-cookies").addEventListener("click", () => {
      localStorage.setItem(COOKIE_KEY, "1");
      banner.remove();
    });
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;
    const animate = (el) => {
      const target = parseInt(el.dataset.counter, 10);
      if (!target) return;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target.toLocaleString("en-IN") + (el.dataset.suffix || "");
          clearInterval(timer);
        } else {
          el.textContent = current.toLocaleString("en-IN") + (el.dataset.suffix || "");
        }
      }, 25);
    };
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate(e.target);
            obs.unobserve(e.target);
          }
        });
      });
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animate);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    window.updateCartBadge();
    renderCookieBanner();
    initCounters();

    document.querySelectorAll(".accordion-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  });
})();
