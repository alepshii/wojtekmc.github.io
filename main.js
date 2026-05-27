/**
 * WojtekMC – main.js
 * Logika strony, sklep, animacje, modal
 */

// ─── Custom font loader ───────────────────────────────────────────────────
// Reads CONFIG.font and injects a @font-face + updates --font-main variable.
// Supports .ttf, .woff, .woff2 – just set the path in config.js.

function applyCustomFont() {
  const fontCfg = CONFIG.font;
  if (!fontCfg || !fontCfg.path) return; // no custom font, use Nunito from Google

  const ext = fontCfg.path.split('.').pop().toLowerCase();
  const formatMap = { ttf: 'truetype', woff: 'woff', woff2: 'woff2', otf: 'opentype' };
  const format = formatMap[ext] || 'truetype';
  const familyName = fontCfg.name || 'CustomFont';

  const styleEl = document.getElementById('custom-font-style');
  if (styleEl) {
    styleEl.textContent = `
      @font-face {
        font-family: '${familyName}';
        src: url('${fontCfg.path}') format('${format}');
        font-weight: normal;
        font-style: normal;
        font-display: swap;
      }
      :root {
        --font-main: '${familyName}', 'Nunito', 'Segoe UI', sans-serif;
      }
    `;
  }
}

// ─── Apply config to DOM ───────────────────────────────────────────────────

function applyConfig() {
  const C = CONFIG;

  // Server name & tagline — logo z kolorowym MC
  const logoHTML = `<span style="color:#ffffff">Wojtek</span><span style="color:#4ac800">MC</span>`;
  document.title = `${C.server.name} – Anarchia Practice`;
  setHTML("nav-logo",      logoHTML);
  setHTML("hero-title",    logoHTML);
  setText("hero-tagline",  C.server.description);
  setText("ip-display",    C.server.ip);
  setText("ip-version",    `Wersja: ${C.server.version}`);
  setHTML("footer-logo",   logoHTML);
  setText("footer-desc",   C.server.description);
  setText("footer-year",   C.footer.year);
  setHTML("footer-made",   `Strona stworzona przez <span class="footer-author">${C.footer.madeBy}</span>`);
  setText("footer-copy",   `© ${C.footer.year} ${C.server.name}. Wszelkie prawa zastrzeżone.`);
  setText("footer-disclaimer", C.footer.copyrightNote);

  // Banner
  const bannerEl = document.getElementById("hero-banner");
  if (bannerEl) {
    bannerEl.src = C.banner.path;
    bannerEl.alt = C.banner.alt;
  }

  // Socials
  buildSocials();

  // Shop
  buildRanks();
  buildPackages();
  buildKeys();

  // Payment options in modal
  buildPaymentOptions();
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
function setHTML(id, val) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = val;
}

// ─── Socials ──────────────────────────────────────────────────────────────

const SOCIAL_META = {
  discord:   { icon: "fab fa-discord",   label: "Discord",   color: "#5865f2" },
  youtube:   { icon: "fab fa-youtube",   label: "YouTube",   color: "#ff0000" },
  tiktok:    { icon: "fab fa-tiktok",    label: "TikTok",    color: "#ffffff" },
  instagram: { icon: "fab fa-instagram", label: "Instagram", color: "#e1306c" },
  twitter:   { icon: "fab fa-twitter",   label: "Twitter",   color: "#1da1f2" },
};

function buildSocials() {
  const container = document.getElementById("social-icons");
  if (!container) return;
  container.innerHTML = "";
  const socials = CONFIG.socials;
  let hasAny = false;
  for (const [key, url] of Object.entries(socials)) {
    if (!url) continue;
    hasAny = true;
    const meta = SOCIAL_META[key] || { icon: "fas fa-link", label: key, color: "#fff" };
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "social-icon";
    a.title = meta.label;
    a.style.setProperty("--social-color", meta.color);
    a.innerHTML = `<i class="${meta.icon}"></i><span>${meta.label}</span>`;
    container.appendChild(a);
  }
  if (!hasAny) {
    container.innerHTML = `<p class="no-socials">Brak skonfigurowanych sociali.</p>`;
  }
}

// ─── Shop – Ranks ─────────────────────────────────────────────────────────

function buildRanks() {
  const grid = document.getElementById("ranks-grid");
  if (!grid) return;
  grid.innerHTML = "";
  CONFIG.shop.ranks.forEach(rank => {
    const card = document.createElement("div");
    card.className = "rank-card" + (rank.popular ? " popular" : "");
    card.style.setProperty("--rank-color", rank.color);

    const featuresHTML = rank.features
      .map(f => `<li>${f}</li>`)
      .join("");

    card.innerHTML = `
      ${rank.popular ? '<div class="popular-badge">Najpopularniejsze</div>' : ""}
      <div class="rank-header">
        <div class="rank-name" style="color:${rank.color}">${rank.name}</div>
      </div>
      <div class="rank-prices">
        <div class="price-option">
          <span class="price-label">Miesięcznie</span>
          <span class="price-value">${formatPrice(rank.priceMonthly)}</span>
        </div>
        <div class="price-divider">/</div>
        <div class="price-option">
          <span class="price-label">Na zawsze</span>
          <span class="price-value">${formatPrice(rank.priceForever)}</span>
        </div>
      </div>
      <ul class="rank-features">${featuresHTML}</ul>
      <div class="rank-btns">
        <button class="btn-buy btn-monthly" onclick="openModal('rank', '${rank.id}', 'monthly')">
          Kup miesięcznie
        </button>
        <button class="btn-buy btn-forever" onclick="openModal('rank', '${rank.id}', 'forever')">
          Kup na zawsze
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ─── Shop – Packages ──────────────────────────────────────────────────────

function buildPackages() {
  const grid = document.getElementById("packages-grid");
  if (!grid) return;
  grid.innerHTML = "";
  CONFIG.shop.packages.forEach(pkg => {
    const card = document.createElement("div");
    card.className = "package-card" + (pkg.popular ? " popular" : "");

    const contentsHTML = pkg.contents
      .map(c => `<li>${c}</li>`)
      .join("");

    card.innerHTML = `
      ${pkg.popular ? '<div class="popular-badge">Najpopularniejszy</div>' : ""}
      <div class="package-name">${pkg.name}</div>
      <div class="package-price">${formatPrice(pkg.price)}</div>
      <ul class="package-contents">${contentsHTML}</ul>
      <button class="btn-buy" onclick="openModal('package', '${pkg.id}', null)">
        Kup teraz
      </button>
    `;
    grid.appendChild(card);
  });
}

// ─── Shop – Keys ──────────────────────────────────────────────────────────

function buildKeys() {
  const grid = document.getElementById("keys-grid");
  if (!grid) return;
  grid.innerHTML = "";
  CONFIG.shop.keys.forEach(key => {
    const card = document.createElement("div");
    card.className = "key-card" + (key.popular ? " popular" : "");
    card.style.setProperty("--key-color", key.color);

    card.innerHTML = `
      ${key.popular ? '<div class="popular-badge">Najpopularniejszy</div>' : ""}
      <div class="key-name" style="color:${key.color}">${key.name}</div>
      <div class="key-price">${formatPrice(key.price)} / szt.</div>
      <button class="btn-buy" onclick="openModal('key', '${key.id}', null)">
        Kup klucze
      </button>
    `;
    grid.appendChild(card);
  });
}

// ─── Payment options ──────────────────────────────────────────────────────

function buildPaymentOptions() {
  const container = document.getElementById("payment-options");
  if (!container) return;
  container.innerHTML = "";
  CONFIG.shop.paymentMethods.forEach((method, i) => {
    const label = document.createElement("label");
    label.className = "payment-option";
    label.innerHTML = `
      <input type="radio" name="payment" value="${method}" ${i === 0 ? "checked" : ""} required />
      <span class="payment-label">${method}</span>
    `;
    container.appendChild(label);
  });
}

function getPaymentIcon(method) {
  return "";
}

// ─── Shop Tabs ────────────────────────────────────────────────────────────

function switchTab(tabName, btn) {
  document.querySelectorAll(".shop-tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".shop-tab-content").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  const content = document.getElementById(`tab-${tabName}`);
  if (content) {
    content.classList.add("active");
    // Animate cards in
    const cards = content.querySelectorAll("[class$='-card'], .rank-card, .package-card, .key-card");
    cards.forEach((card, i) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      setTimeout(() => {
        card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, i * 60);
    });
  }
}

// ─── Modal ────────────────────────────────────────────────────────────────

let currentItem = null;

function openModal(type, id, variant) {
  let item = null;
  let price = 0;
  let title = "";
  let infoHTML = "";
  let showQty = false;

  if (type === "rank") {
    item = CONFIG.shop.ranks.find(r => r.id === id);
    if (!item) return;
    price = variant === "monthly" ? item.priceMonthly : item.priceForever;
    title = `Kup rangę ${item.name}`;
    infoHTML = `
      <div class="modal-item-badge" style="color:${item.color}">${item.name}</div>
      <div class="modal-item-price">${formatPrice(price)} – ${variant === "monthly" ? "miesięcznie" : "na zawsze"}</div>
    `;
  } else if (type === "package") {
    item = CONFIG.shop.packages.find(p => p.id === id);
    if (!item) return;
    price = item.price;
    title = item.name;
    infoHTML = `
      <div class="modal-item-badge">${item.name}</div>
      <div class="modal-item-price">${formatPrice(price)}</div>
      <ul class="modal-contents">${item.contents.map(c => `<li>${c}</li>`).join("")}</ul>
    `;
  } else if (type === "key") {
    item = CONFIG.shop.keys.find(k => k.id === id);
    if (!item) return;
    price = item.price;
    title = item.name;
    showQty = true;
    infoHTML = `
      <div class="modal-item-badge" style="color:${item.color}">${item.name}</div>
      <div class="modal-item-price">${formatPrice(price)} / szt.</div>
    `;
  }

  currentItem = { type, id, variant, item, basePrice: price };

  setHTML("modal-title", title);
  setHTML("modal-item-info", infoHTML);

  const qtyGroup = document.getElementById("qty-group");
  if (qtyGroup) {
    qtyGroup.style.display = showQty ? "block" : "none";
  }

  const qtyInput = document.getElementById("quantity");
  if (qtyInput) qtyInput.value = 1;

  updatePriceTotal();

  document.getElementById("modal-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (e.target === document.getElementById("modal-overlay")) {
    closeModalDirect();
  }
}

function closeModalDirect() {
  document.getElementById("modal-overlay").classList.remove("active");
  document.body.style.overflow = "";
  document.getElementById("purchase-form").reset();
  buildPaymentOptions();
}

function changeQty(delta) {
  const input = document.getElementById("quantity");
  if (!input) return;
  let val = parseInt(input.value) + delta;
  val = Math.max(1, Math.min(CONFIG.shop.maxQuantity, val));
  input.value = val;
  updatePriceTotal();
}

function updatePriceTotal() {
  const totalEl = document.getElementById("price-total");
  if (!totalEl || !currentItem) return;
  const qty = parseInt(document.getElementById("quantity")?.value || 1);
  const total = currentItem.basePrice * qty;
  totalEl.textContent = `Łącznie: ${formatPrice(total)}`;
}

document.getElementById("quantity")?.addEventListener("input", updatePriceTotal);

function submitPurchase(e) {
  e.preventDefault();
  const nick = document.getElementById("mc-nick").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked')?.value;
  const email = document.getElementById("email").value.trim();
  const qty = parseInt(document.getElementById("quantity")?.value || 1);

  if (!nick || !payment) {
    showToast("Wypełnij wszystkie wymagane pola!", "error");
    return;
  }

  // Buduj listę zakupu do schowka
  const item = currentItem?.item;
  const type = currentItem?.type;
  const variant = currentItem?.variant;

  let lines = [];
  lines.push("=== ZAMÓWIENIE WojtekMC ===");
  lines.push(`Nick: ${nick}`);
  lines.push(`Metoda płatności: ${payment}`);
  if (email) lines.push(`Email: ${email}`);
  lines.push("");

  if (type === "rank") {
    const period = variant === "monthly" ? "miesięcznie" : "na zawsze";
    const price = variant === "monthly" ? item.priceMonthly : item.priceForever;
    lines.push(`Ranga: ${item.name} (${period})`);
    lines.push(`Cena: ${formatPrice(price)}`);
    lines.push("");
    lines.push("Otrzymujesz:");
    item.features.forEach(f => lines.push(`  - ${f}`));
  } else if (type === "package") {
    lines.push(`Pakiet: ${item.name}`);
    lines.push(`Cena: ${formatPrice(item.price)}`);
    lines.push("");
    lines.push("Otrzymujesz:");
    item.contents.forEach(c => lines.push(`  - ${c}`));
  } else if (type === "key") {
    lines.push(`Klucz: ${item.name} x${qty}`);
    lines.push(`Cena: ${formatPrice(item.price * qty)} (${qty} szt. x ${formatPrice(item.price)})`);
  }

  lines.push("");
  lines.push("Wklej tę wiadomość w tickecie na Discordzie.");
  lines.push("=========================");

  const orderText = lines.join("\n");

  // Kopiuj do schowka
  navigator.clipboard.writeText(orderText).catch(() => {
    const ta = document.createElement("textarea");
    ta.value = orderText;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  });

  showToast("Skopiowano zamówienie! Przekierowuję na Discord...", "success");

  setTimeout(() => {
    closeModalDirect();
    window.open(CONFIG.shop.discordUrl, "_blank");
  }, 1800);
}

// ─── Copy IP ──────────────────────────────────────────────────────────────

function copyIP() {
  const ip = CONFIG.server.ip;
  navigator.clipboard.writeText(ip).then(() => {
    showToast(`Skopiowano: ${ip}`, "success");
    const btn = document.getElementById("copy-btn");
    const icon = document.getElementById("copy-icon");
    const text = document.getElementById("copy-text");
    if (btn) {
      btn.classList.add("copied");
      if (icon) icon.textContent = "";
      if (text) text.textContent = "Skopiowano!";
      setTimeout(() => {
        btn.classList.remove("copied");
        if (icon) icon.textContent = "";
        if (text) text.textContent = "Kopiuj IP";
      }, 2000);
    }
  }).catch(() => {
    // Fallback
    const ta = document.createElement("textarea");
    ta.value = ip;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(`Skopiowano: ${ip}`, "success");
  });
}

// ─── Toast ────────────────────────────────────────────────────────────────

let toastTimer = null;
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ─── Navbar scroll effect ─────────────────────────────────────────────────

window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  }
});

// ─── Particles background ─────────────────────────────────────────────────

function initParticles() {
  const container = document.getElementById("particles-bg");
  if (!container) return;
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 6 + 2;
    const x = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = Math.random() * 10 + 8;
    const opacity = Math.random() * 0.4 + 0.1;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
      opacity: ${opacity};
    `;
    container.appendChild(p);
  }
}

// ─── Scroll reveal animations ─────────────────────────────────────────────

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".about-card, .rank-card, .package-card, .key-card, .ip-card, .step")
    .forEach(el => {
      el.classList.add("reveal");
      observer.observe(el);
    });
}

// ─── Smooth scroll for nav links ──────────────────────────────────────────

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// ─── Helpers ──────────────────────────────────────────────────────────────

function formatPrice(price) {
  return price.toFixed(2).replace(".", ",") + " " + CONFIG.shop.currency;
}

// ─── Init ─────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  applyCustomFont();
  applyConfig();
  initParticles();
  setTimeout(initScrollReveal, 100);
});
