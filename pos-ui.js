// ==========================================
// ماژول گرافیکی و تصویری مدرن (SVG Icons + Real Product Images)
// توسعه: Sirat Digital Services
// ==========================================

let pendingProductImageBase64 = "";

// ۱. تبدیل خودکار آیکون‌های کارت‌های داشبورد به آیکون‌های گرافیکی SVG مدرن
const MODERN_SVG_ICONS = {
  todaySales: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
  todayProfit: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
  netProfit: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
  inventoryValue: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
  todayPurchases: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`,
  todayExpenses: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
  customerDebt: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
  supplierDebt: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`,
  productCount: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`,
  customerCount: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
  salesCount: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`
};

function upgradeDashboardCardsToSVG() {
  document.querySelectorAll("#dashboard .card").forEach(card => {
    const p = card.querySelector("p");
    const iconBox = card.querySelector(".card-icon");
    if (p && iconBox && MODERN_SVG_ICONS[p.id]) {
      iconBox.innerHTML = MODERN_SVG_ICONS[p.id];
      iconBox.style.display = "inline-flex";
      iconBox.style.alignItems = "center";
      iconBox.style.justifyContent = "center";
    }
  });
}

// ۲. آپلود و فشرده‌سازی عکس واقعی اجناس
function handleProductImageUpload(input) {
  const file = input.files?.[0];
  if (!file) {
    pendingProductImageBase64 = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const maxSize = 240;
      let w = img.width;
      let h = img.height;
      if (w > h) {
        if (w > maxSize) { h *= maxSize / w; w = maxSize; }
      } else {
        if (h > maxSize) { w *= maxSize / h; h = maxSize; }
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      pendingProductImageBase64 = canvas.toDataURL("image/jpeg", 0.75);

      const preview = document.getElementById("productImagePreview");
      if (preview) {
        preview.src = pendingProductImageBase64;
        preview.style.display = "block";
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ۳. تصاویر باکیفیت پیش‌فرض برای اجناس سوپرمارکیت (وقتی هنوز عکس آپلود نشده باشد)
function getDefaultGroceryImage(name) {
  const n = String(name || "").toLowerCase();
  if (n.includes("روغن")) return "https://unsplash.com";
  if (n.includes("برنج")) return "https://unsplash.com";
  if (n.includes("چای")) return "https://unsplash.com";
  if (n.includes("نوشابه") || n.includes("جوس") || n.includes("آب")) return "https://unsplash.com";
  if (n.includes("شیر") || n.includes("ماست") || n.includes("پنیر")) return "https://unsplash.com";
  if (n.includes("بیسکویت") || n.includes("کیک") || n.includes("شیرینی")) return "https://unsplash.com";
  if (n.includes("صابون") || n.includes("شامپو") || n.includes("پودر")) return "https://unsplash.com";
  if (n.includes("تخم")) return "https://unsplash.com";
  if (n.includes("بوره") || n.includes("شکر") || n.includes("نمک")) return "https://unsplash.com";
  if (n.includes("عسل") || n.includes("مربا") || n.includes("رب")) return "https://unsplash.com";
  return "https://unsplash.com";
}

// ۴. نمایش کارت‌های تصویری اجناس در صفحه فروش
function renderVisualPOSGrid() {
  const grid = document.getElementById("visualPosGrid");
  if (!grid || !window.appData) return;

  const query = (document.getElementById("visualPosSearch")?.value || "").trim().toLowerCase();
  const items = query
    ? appData.products.filter(p =>
        String(p.name || "").toLowerCase().includes(query) ||
        String(p.barcode || "").toLowerCase().includes(query) ||
        String(p.brand || "").toLowerCase().includes(query)
      )
    : appData.products;

  if (!items.length) {
    grid.innerHTML = "<p style='grid-column:1/-1; color:#94a3b8;'>جنسی برای نمایش یافت نشد.</p>";
    return;
  }

  grid.innerHTML = items.map(p => {
    const qty = Number(p.quantity || 0);
    const outClass = qty <= 0 ? "out" : "";
    const imgSrc = p.image || getDefaultGroceryImage(p.name);

    return `
      <div class="pos-item-card" onclick="quickAddVisualProduct(${p.id})">
        <span class="pos-item-stock ${outClass}">${qty > 0 ? qty + " " + (p.unit || "عدد") : "تمام"}</span>
        <img src="${imgSrc}" alt="${safeText(p.name)}" class="pos-item-img" loading="lazy">
        <p class="pos-item-name">${safeText(p.name)}</p>
        <p class="pos-item-price">${money(p.price)}</p>
      </div>
    `;
  }).join("");
}

function quickAddVisualProduct(productId) {
  const product = appData.products.find(p => Number(p.id) === Number(productId));
  if (!product) return;

  const existing = saleCart.find(x => Number(x.productId) === Number(productId));
  const requested = 1 + (existing ? existing.quantity : 0);

  if (Number(product.quantity || 0) < requested) {
    return alert(`موجودی «${product.name}» کافی نیست! موجودی فعلی: ${Number(product.quantity || 0)}`);
  }

  const unitPrice = Number(product.price || 0);
  const costPrice = Number(product.costPrice || 0);

  if (existing) {
    existing.quantity += 1;
    existing.total = existing.quantity * unitPrice;
    existing.costTotal = existing.quantity * costPrice;
  } else {
    saleCart.push({
      productId: Number(product.id),
      productName: product.name,
      quantity: 1,
      unitPrice,
      total: unitPrice,
      costTotal: costPrice
    });
  }

  renderSaleCart();
}

document.addEventListener("DOMContentLoaded", () => {
  upgradeDashboardCardsToSVG();

  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", () => {
      const savedImg = pendingProductImageBase64;
      setTimeout(async () => {
        if (savedImg && window.appData?.products?.length) {
          const latest = appData.products[appData.products.length - 1];
          if (latest && !latest.image) {
            await updateRecord("products", { ...latest, image: savedImg });
            pendingProductImageBase64 = "";
            const preview = document.getElementById("productImagePreview");
            if (preview) preview.style.display = "none";
            await refreshApp();
          }
        }
      }, 900);
    });
  }

  setInterval(() => {
    upgradeDashboardCardsToSVG();
    if (document.getElementById("sales")?.classList.contains("active")) {
      renderVisualPOSGrid();
    }
  }, 1200);
});

// بستن خودکار منوی کشویی موبایل پس از کلیک روی هر گزینه
document.addEventListener("click", e => {
  if (e.target.closest(".menu button")) {
    const menuEl = document.querySelector(".menu");
    const btnEl = document.getElementById("mobileMenuBtn");
    if (menuEl) menuEl.classList.remove("open-mobile");
    if (btnEl) btnEl.textContent = "☰ باز کردن منوی بخش‌های سیستم";
  }
});

