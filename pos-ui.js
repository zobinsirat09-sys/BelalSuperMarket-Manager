// ==========================================
// ماژول جامع رابط کاربری فروشگاهی، چارت‌های متنوع، بیلانس و تعداد اعشاری
// نسخه: v31 | توسعه: Sirat Digital Services
// ==========================================

let pendingProductImageBase64 = "";

const MODERN_SVG_ICONS = {
  todaySales: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
  todayProfit: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
  netProfit: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
  inventoryValue: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`,
  todayPurchases: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`,
  todayExpenses: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
  customerDebt: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>`,
  supplierDebt: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`,
  productCount: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`,
  customerCount: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
  salesCount: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`,
  sumTotalSales: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
  sumCustomerDebt: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>`,
  sumSupplierDebt: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`,
  sumExpensesOnly: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path></svg>`,
  sumExpensesPlusSupplierDebt: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
  sumStockValue: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`
};

const MENU_SVG_ICONS = {
  dashboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`,
  summaryPage: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
  products: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`,
  purchases: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`,
  sales: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`,
  customers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>`,
  suppliers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"></path><path d="M5 21V7l8-4v18"></path><path d="M19 21V11l-6-4"></path></svg>`,
  warehouse: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"></path></svg>`,
  capital: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
  expenses: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path></svg>`,
  accounting: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line></svg>`,
  reports: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
  settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`
};

function upgradeAllIconsAndButtons() {
  document.querySelectorAll(".card").forEach(card => {
    const p = card.querySelector("p");
    const iconBox = card.querySelector(".card-icon");
    if (p && iconBox && MODERN_SVG_ICONS[p.id]) {
      iconBox.innerHTML = MODERN_SVG_ICONS[p.id];
    }
  });

  document.querySelectorAll(".menu button").forEach(btn => {
    if (btn.dataset.svgDone) return;
    const onclickStr = btn.getAttribute("onclick") || "";
    const match = onclickStr.match(/showPage\('([^']+)'\)/);
    if (match && MENU_SVG_ICONS[match[1]]) {
      const cleanLabel = btn.textContent.replace(/^[^\u0600-\u06FFa-zA-Z0-9]+/, "").trim();
      btn.innerHTML = `${MENU_SVG_ICONS[match[1]]} <span>${cleanLabel}</span>`;
      btn.dataset.svgDone = "yes";
    }
  });

  document.querySelectorAll("button").forEach(btn => {
    const onclickStr = btn.getAttribute("onclick") || "";
    if (onclickStr.includes("startCameraScanner") && !btn.dataset.svgDone) {
      btn.className = "btn-modern-cam";
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
        <span>اسکن بارکد</span>`;
      btn.dataset.svgDone = "yes";
    }

    if (onclickStr.includes("toggleQuickAddProduct") && !btn.dataset.svgDone) {
      btn.className = "btn-modern-quick";
      btn.innerHTML = `
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="16"></line>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
        <span>جنس در لیست نیست؟ ثبت سریع همین‌جا</span>`;
      btn.dataset.svgDone = "yes";
    }
  });
}

function handleProductImageUpload(input) {
  const file = input.files?.[0];
  if (!file) { pendingProductImageBase64 = ""; return; }
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const maxSize = 240;
      let w = img.width, h = img.height;
      if (w > h && w > maxSize) { h *= maxSize / w; w = maxSize; }
      else if (h > maxSize) { w *= maxSize / h; h = maxSize; }
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      pendingProductImageBase64 = canvas.toDataURL("image/jpeg", 0.75);
      const preview = document.getElementById("productImagePreview");
      if (preview) { preview.src = pendingProductImageBase64; preview.style.display = "block"; }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function getProductCardGraphic(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${safeText(product.name)}" class="pos-item-img">`;
  }

  const n = String(product.name || "").toLowerCase();
  let photoUrl = "https://unsplash.com";
  let label = "کالای فروشگاه";
  let color = "#10b981";

  if (n.includes("ساجق") || n.includes("آدامس") || n.includes("شکلات") || n.includes("شیرینی")) {
    photoUrl = "https://unsplash.com";
    label = "ساجق و شکلات"; color = "#ec4899";
  } else if (n.includes("میوه") || n.includes("سیب") || n.includes("انار") || n.includes("انگور") || n.includes("کیله") || n.includes("مالته") || n.includes("تربوز")) {
    photoUrl = "https://unsplash.com";
    label = "میوه تازه"; color = "#22c55e";
  } else if (n.includes("سبزی") || n.includes("کچالو") || n.includes("پیاز") || n.includes("بادنجان") || n.includes("رومی")) {
    photoUrl = "https://unsplash.com";
    label = "سبزیجات تازه"; color = "#10b981";
  } else if (n.includes("شیر")) {
    photoUrl = "https://unsplash.com";
    label = "شیر و لبنیات"; color = "#38bdf8";
  } else if (n.includes("قیماق") || n.includes("پنیر") || n.includes("ماست") || n.includes("مسکه")) {
    photoUrl = "https://unsplash.com";
    label = "لبنیات و صبحانه"; color = "#60a5fa";
  } else if (n.includes("بیسکویت") || n.includes("کیک") || n.includes("بسکویت") || n.includes("کلچه")) {
    photoUrl = "https://unsplash.com";
    label = "بیسکویت و کیک"; color = "#f59e0b";
  } else if (n.includes("مربا") || n.includes("عسل")) {
    photoUrl = "https://unsplash.com";
    label = "مربا و عسل"; color = "#f43f5e";
  } else if (n.includes("ماینیس") || n.includes("کیچیپ") || n.includes("کیچپ") || n.includes("سس") || n.includes("ترشی") || n.includes("سرکه") || n.includes("رب")) {
    photoUrl = "https://unsplash.com";
    label = "سس و چاشنی"; color = "#ef4444";
  } else if (n.includes("تون") || n.includes("ماهی") || n.includes("گوشت") || n.includes("مرغ")) {
    photoUrl = "https://unsplash.com";
    label = "گوشت و کنسرو"; color = "#fb923c";
  } else if (n.includes("چای") || n.includes("قهوه")) {
    photoUrl = "https://unsplash.com";
    label = "چای و دمنوش"; color = "#22c55e";
  } else if (n.includes("روغن")) {
    photoUrl = "https://unsplash.com";
    label = "روغن خوراکی"; color = "#eab308";
  } else if (n.includes("برنج") || n.includes("آرد") || n.includes("ماکارونی") || n.includes("لوبیا") || n.includes("نخود")) {
    photoUrl = "https://unsplash.com";
    label = "برنج و حبوبات"; color = "#facc15";
  } else if (n.includes("پودر") || n.includes("شوینده") || n.includes("واسلین") || n.includes("صابون") || n.includes("شامپو")) {
    photoUrl = "https://unsplash.com";
    label = "مواد شوینده"; color = "#a78bfa";
  } else if (n.includes("دستمال")) {
    photoUrl = "https://unsplash.com";
    label = "دستمال و بهداشتی"; color = "#2dd4bf";
  } else if (n.includes("نوشابه") || n.includes("آب") || n.includes("جوس") || n.includes("انرژی")) {
    photoUrl = "https://unsplash.com";
    label = "نوشیدنی"; color = "#38bdf8";
  } else if (n.includes("تخم")) {
    photoUrl = "https://unsplash.com";
    label = "تخم‌مرغ"; color = "#fbbf24";
  } else if (n.includes("بوره") || n.includes("شکر") || n.includes("نمک")) {
    photoUrl = "https://unsplash.com";
    label = "شکر و نمک"; color = "#e2e8f0";
  }

  return `
    <div style="position:relative; width:100%; height:80px; margin-bottom:7px;">
      <img src="${photoUrl}" alt="${safeText(product.name)}" class="pos-item-img" style="width:100%; height:80px; object-fit:cover; border-radius:10px; display:block;"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div style="display:none; width:100%; height:80px; border-radius:10px; background:linear-gradient(135deg, rgba(16,185,129,0.16), rgba(10,16,29,0.95)); border:1px solid ${color}44; flex-direction:column; align-items:center; justify-content:center; padding:6px;">
        <span style="font-size:11px; font-weight:bold; color:${color};">${label}</span>
      </div>
    </div>`;
}

function renderVisualPOSGrid() {
  const grid = document.getElementById("visualPosGrid");
  if (!grid) return;

  const products = (typeof appData !== "undefined" && Array.isArray(appData.products)) ? appData.products : [];
  const query = (document.getElementById("visualPosSearch")?.value || "").trim().toLowerCase();

  if (!products.length) {
    grid.innerHTML = "<p style='grid-column:1/-1; color:#94a3b8; text-align:center; padding:12px;'>هنوز جنسی ثبت نشده است.</p>";
    return;
  }

  const items = query
    ? products.filter(p =>
        String(p.name || "").toLowerCase().includes(query) ||
        String(p.barcode || "").toLowerCase().includes(query) ||
        String(p.brand || "").toLowerCase().includes(query)
      )
    : products;

  if (!items.length) {
    grid.innerHTML = "<p style='grid-column:1/-1; color:#94a3b8; text-align:center; padding:12px;'>جنسی با این نام یافت نشد.</p>";
    return;
  }

  grid.innerHTML = items.map(p => {
    const qty = Number(p.quantity || 0);
    const outClass = qty <= 0 ? "out" : "";

    return `
      <div class="pos-item-card" onclick="quickAddVisualProduct(${p.id})">
        <span class="pos-item-stock ${outClass}">${qty > 0 ? qty + " " + (p.unit || "عدد") : "تمام"}</span>
        ${getProductCardGraphic(p)}
        <p class="pos-item-name">${safeText(p.name)}</p>
        <p class="pos-item-price">نرخ فروش: ${money(p.price)}</p>
      </div>
    `;
  }).join("");
}

function handleUnifiedPosSearch(val) {
  renderVisualPOSGrid();
  const code = String(val || "").trim();
  if (!code || typeof appData === "undefined") return;

  const exactBarcodeProduct = appData.products.find(p => String(p.barcode || "").trim() === code);
  if (exactBarcodeProduct) {
    quickAddVisualProduct(exactBarcodeProduct.id);
    const input = document.getElementById("visualPosSearch");
    if (input) input.value = "";
    renderVisualPOSGrid();
  }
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
  updateCheckoutButtonState();
}

window.setCartExactQty = function(idx, rawVal) {
  const item = saleCart[idx];
  if (!item) return;

  const newQty = Number(rawVal);
  if (!Number.isFinite(newQty) || newQty <= 0) return;

  const prod = appData.products.find(p => Number(p.id) === Number(item.productId));
  if (prod && Number(prod.quantity || 0) < newQty) {
    alert(`موجودی گدام برای «${item.productName}» فقط ${prod.quantity} ${prod.unit || "واحد"} است.`);
    renderSaleCart();
    return;
  }

  item.quantity = Math.round(newQty * 1000) / 1000;
  item.total = Math.round(item.quantity * Number(item.unitPrice || 0) * 100) / 100;
  item.costTotal = Math.round(item.quantity * Number(prod?.costPrice || 0) * 100) / 100;

  renderSaleCart();
  updateCheckoutButtonState();
};

window.changeCartQty = function(idx, delta) {
  const item = saleCart[idx];
  if (!item) return;

  const prod = appData.products.find(p => Number(p.id) === Number(item.productId));
  const newQty = Math.round((item.quantity + delta) * 1000) / 1000;

  if (newQty <= 0) {
    saleCart.splice(idx, 1);
  } else {
    if (prod && Number(prod.quantity || 0) < newQty) {
      return alert(`موجودی گدام برای «${item.productName}» فقط ${prod.quantity} ${prod.unit || "واحد"} است.`);
    }
    item.quantity = newQty;
    item.total = Math.round(newQty * Number(item.unitPrice || 0) * 100) / 100;
    item.costTotal = Math.round(newQty * Number(prod?.costPrice || 0) * 100) / 100;
  }
  renderSaleCart();
  updateCheckoutButtonState();
};

const originalRenderSaleCart = window.renderSaleCart;
window.renderSaleCart = function() {
  if (typeof originalRenderSaleCart === "function") originalRenderSaleCart();
  const area = document.getElementById("saleCartList");
  if (!area) return;

  if (!Array.isArray(saleCart) || !saleCart.length) {
    area.innerHTML = "<p>سبد خرید خالی است.</p>";
    updateCheckoutButtonState();
    return;
  }

  area.innerHTML = tableHTML(
    ["جنس", "مقدار / تعداد (اعشاری مجاز)", "نرخ فروش", "مجموع", "حذف"],
    saleCart.map((item, idx) => `<tr>
      <td><strong>${safeText(item.productName)}</strong></td>
      <td style="white-space:nowrap; display:flex; align-items:center; gap:4px;">
        <button type="button" onclick="changeCartQty(${idx}, -1)" style="background:#dc2626; color:#fff; padding:4px 9px; font-weight:bold; margin:0;">−</button>
        <input type="number" step="0.01" min="0.01" value="${item.quantity}" onchange="setCartExactQty(${idx}, this.value)" style="width:68px; text-align:center; padding:5px 4px; font-weight:bold; border-radius:8px;">
        <button type="button" onclick="changeCartQty(${idx}, 1)" style="background:#059669; color:#fff; padding:4px 9px; font-weight:bold; margin:0;">+</button>
      </td>
      <td>${money(item.unitPrice)}</td>
      <td style="color:#34d399; font-weight:bold;">${money(item.total)}</td>
      <td><button type="button" data-remove-cart="${idx}">حذف</button></td>
    </tr>`)
  );
  updateCheckoutButtonState();
};

function updateCheckoutButtonState() {
  const paymentSelect = document.getElementById("salePaymentType");
  const checkoutBtn = document.querySelector("#checkoutSaleForm button[type='submit']");
  if (!paymentSelect || !checkoutBtn) return;

  const hasPaymentType = paymentSelect.value !== "";
  const hasCartItems = typeof saleCart !== "undefined" && Array.isArray(saleCart) && saleCart.length > 0;

  if (!hasPaymentType || !hasCartItems) {
    checkoutBtn.disabled = true;
    checkoutBtn.style.background = "#1e293b";
    checkoutBtn.style.color = "#64748b";
    checkoutBtn.style.cursor = "not-allowed";
    checkoutBtn.style.opacity = "0.65";
  } else {
    checkoutBtn.disabled = false;
    checkoutBtn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
    checkoutBtn.style.color = "#ffffff";
    checkoutBtn.style.cursor = "pointer";
    checkoutBtn.style.opacity = "1";
  }
}

function buildHorizontalBars(items) {
  const maxVal = Math.max(...items.map(i => i.value), 1);
  return items.map(item => {
    const pct = Math.min(100, Math.round((item.value / maxVal) * 100));
    return `
      <div class="chart-row" style="margin-bottom:12px;">
        <div class="chart-label-row">
          <span>${item.label}</span>
          <strong style="color:#f8fafc;">${money(item.value)} (${pct}%)</strong>
        </div>
        <div class="chart-track">
          <div class="chart-fill" data-target-width="${pct}%" style="background:${item.color};"></div>
        </div>
      </div>
    `;
  }).join("");
}

function buildVerticalColumns(items) {
  if (!items.length) return "<p style='color:#94a3b8;'>هنوز داده‌ای برای نمایش نمودار ثبت نشده است.</p>";
  const maxVal = Math.max(...items.map(i => i.value), 1);
  return `
    <div style="display:flex; align-items:flex-end; justify-content:space-around; gap:10px; height:185px; padding:18px 10px 6px; background:#090e1a; border-radius:14px; border:1px solid #1e293b; overflow-x:auto;">
      ${items.map(item => {
        const hPct = Math.max(8, Math.round((item.value / maxVal) * 100));
        return `
          <div style="display:flex; flex-direction:column; align-items:center; flex:1; min-width:56px; height:100%; justify-content:flex-end;">
            <span style="font-size:10.5px; color:#cbd5e1; margin-bottom:4px;">${Number(item.value).toLocaleString()}</span>
            <div class="v-col-bar" data-target-height="${hPct}%" style="width:100%; max-width:36px; height:4%; background:${item.color}; border-radius:8px 8px 0 0; transition: height 1s cubic-bezier(0.22, 1, 0.36, 1);"></div>
            <span style="font-size:11px; color:#94a3b8; margin-top:6px; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:78px;">${safeText(item.label)}</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function buildDonutChart(segments) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  if (total <= 0) return "<p style='color:#94a3b8;'>داده‌ای برای رسم نمودار دایره‌ای موجود نیست.</p>";

  let currentDeg = 0;
  const gradientParts = segments.map(seg => {
    const deg = (seg.value / total) * 360;
    const part = `${seg.hex} ${currentDeg}deg ${currentDeg + deg}deg`;
    currentDeg += deg;
    return part;
  }).join(", ");

  return `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:24px; padding:12px;">
      <div style="width:170px; height:170px; border-radius:50%; background:conic-gradient(${gradientParts}); display:flex; align-items:center; justify-content:center; box-shadow:0 10px 28px rgba(0,0,0,0.55);">
        <div style="width:108px; height:108px; border-radius:50%; background:#121a2b; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:6px;">
          <span style="font-size:10.5px; color:#94a3b8;">گردش کل</span>
          <strong style="font-size:12px; color:#34d399;">${money(total)}</strong>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px; min-width:225px;">
        ${segments.map(seg => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; font-size:12.5px; background:#090e1a; padding:8px 12px; border-radius:10px; border:1px solid #1e293b;">
            <span style="display:flex; align-items:center; gap:8px;">
              <span style="width:11px; height:11px; border-radius:3px; background:${seg.hex}; display:inline-block;"></span>
              ${seg.label}
            </span>
            <strong>${money(seg.value)}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderAllSystemChartsAndBalance() {
  if (typeof appData === "undefined" || !Array.isArray(appData.sales)) return;

  const totalSales = appData.sales.reduce((s, x) => s + Number(x.total || 0), 0);
  const totalCost = appData.sales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const totalExpenses = appData.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  const customerDebt = appData.customers.reduce((s, c) => s + Number(c.debt || 0), 0);
  const supplierDebt = appData.suppliers.reduce((s, x) => s + Number(x.debt || 0), 0);
  const stockValue = appData.products.reduce((s, p) => s + Number(p.quantity || 0) * Number(p.costPrice || 0), 0);
  const expensesPlusSupplier = totalExpenses + supplierDebt;
  const netProfit = Math.max(0, totalSales - totalCost - totalExpenses);

  const setMoneyText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = money(val); };
  setMoneyText("sumTotalSales", totalSales);
  setMoneyText("sumCustomerDebt", customerDebt);
  setMoneyText("sumSupplierDebt", supplierDebt);
  setMoneyText("sumExpensesOnly", totalExpenses);
  setMoneyText("sumExpensesPlusSupplierDebt", expensesPlusSupplier);
  setMoneyText("sumStockValue", stockValue);

  const dashBox = document.getElementById("animatedFinanceChart");
  if (dashBox && !dashBox.dataset.drawn) {
    dashBox.innerHTML = buildHorizontalBars([
      { label: "مجموع عمومی فروش", value: totalSales, color: "linear-gradient(90deg, #10b981, #34d399)" },
      { label: "ارزش سرمایه گدام", value: stockValue, color: "linear-gradient(90deg, #0284c7, #38bdf8)" },
      { label: "باقیداری مشتریان", value: customerDebt, color: "linear-gradient(90deg, #f59e0b, #fbbf24)" },
      { label: "مجموع مصارف + قرض عمده‌فروشان", value: expensesPlusSupplier, color: "linear-gradient(90deg, #ef4444, #f87171)" },
      { label: "مفاد خالص کل", value: netProfit, color: "linear-gradient(90deg, #8b5cf6, #a78bfa)" }
    ]);
    dashBox.dataset.drawn = "yes";
  }

  const sumChart = document.getElementById("summaryPageChart");
  if (sumChart && !sumChart.dataset.drawn) {
    sumChart.innerHTML = buildDonutChart([
      { label: "مجموع عمومی فروش", value: totalSales, hex: "#10b981" },
      { label: "ارزش سرمایه گدام", value: stockValue, hex: "#38bdf8" },
      { label: "باقیداری مشتریان", value: customerDebt, hex: "#f59e0b" },
      { label: "مصارف + قرض عمده‌فروشان", value: expensesPlusSupplier, hex: "#ef4444" }
    ]);
    sumChart.dataset.drawn = "yes";
  }

  const salesChart = document.getElementById("salesPageChart");
  if (salesChart && !salesChart.dataset.drawn) {
    const recent7 = [...appData.sales].slice(-7).map(s => ({
      label: `#${s.id} ${s.customerName || "گذری"}`,
      value: Number(s.total || 0),
      color: "linear-gradient(180deg, #34d399, #059669)"
    }));
    salesChart.innerHTML = buildVerticalColumns(recent7);
    salesChart.dataset.drawn = "yes";
  }

  const purchChart = document.getElementById("purchasesPageChart");
  if (purchChart && !purchChart.dataset.drawn) {
    const totalPurch = appData.purchases.reduce((s, x) => s + Number(x.total || 0), 0);
    const paidPurch = appData.purchases.reduce((s, x) => s + Number(x.paid || 0), 0);
    purchChart.innerHTML = buildHorizontalBars([
      { label: "مجموع کل خرید عمده", value: totalPurch, color: "linear-gradient(90deg, #38bdf8, #0284c7)" },
      { label: "مبلغ پرداخت‌شده نقدی", value: paidPurch, color: "linear-gradient(90deg, #10b981, #059669)" },
      { label: "باقیمانده قرض به عمده‌فروشان", value: supplierDebt, color: "linear-gradient(90deg, #f43f5e, #e11d48)" }
    ]);
    purchChart.dataset.drawn = "yes";
  }

  const custChart = document.getElementById("customersPageChart");
  if (custChart && !custChart.dataset.drawn) {
    const topDebtors = [...appData.customers]
      .filter(c => Number(c.debt || 0) > 0)
      .sort((a, b) => Number(b.debt) - Number(a.debt))
      .slice(0, 6)
      .map(c => ({ label: c.name, value: Number(c.debt), color: "linear-gradient(180deg, #fbbf24, #d97706)" }));
    custChart.innerHTML = buildVerticalColumns(topDebtors);
    custChart.dataset.drawn = "yes";
  }

  const whChart = document.getElementById("warehousePageChart");
  if (whChart && !whChart.dataset.drawn) {
    const topStock = [...appData.products]
      .map(p => ({ label: p.name, value: Number(p.quantity || 0) * Number(p.costPrice || 0), color: "linear-gradient(90deg, #38bdf8, #6366f1)" }))
      .filter(x => x.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
    whChart.innerHTML = buildHorizontalBars(topStock);
    whChart.dataset.drawn = "yes";
  }

  const expChart = document.getElementById("expensesPageChart");
  if (expChart && !expChart.dataset.drawn) {
    const catMap = {};
    appData.expenses.forEach(e => {
      const cat = e.category || "سایر";
      catMap[cat] = (catMap[cat] || 0) + Number(e.amount || 0);
    });
    const palette = ["#f87171", "#fbbf24", "#38bdf8", "#a78bfa", "#34d399", "#fb923c"];
    const segs = Object.entries(catMap).map(([label, value], i) => ({
      label, value, hex: palette[i % palette.length]
    }));
    expChart.innerHTML = buildDonutChart(segs);
    expChart.dataset.drawn = "yes";
  }

  setTimeout(() => {
    document.querySelectorAll(".chart-fill").forEach(bar => {
      bar.style.width = bar.dataset.targetWidth;
    });
    document.querySelectorAll(".v-col-bar").forEach(col => {
      col.style.height = col.dataset.targetHeight;
    });
  }, 60);
}

function filterPurchaseSearchBox() {
  const input = document.getElementById("purchaseProductSearch");
  const results = document.getElementById("purchaseProductResults");
  if (!input || !results) return;
  results.style.display = input.value.trim() === "" ? "none" : "block";
}

document.addEventListener("input", e => {
  if (e.target.id === "purchaseProductSearch") filterPurchaseSearchBox();
});

document.addEventListener("change", updateCheckoutButtonState);
document.addEventListener("click", e => {
  setTimeout(updateCheckoutButtonState, 50);

  if (e.target.closest(".menu button") || e.target.closest(".card")) {
    const menuEl = document.querySelector(".menu");
    const btnEl = document.getElementById("mobileMenuBtn");
    if (menuEl) menuEl.classList.remove("open-mobile");
    if (btnEl) btnEl.textContent = "☰ باز کردن منوی بخش‌های سیستم";

    setTimeout(() => {
      ["animatedFinanceChart", "summaryPageChart", "salesPageChart", "purchasesPageChart", "customersPageChart", "warehousePageChart", "expensesPageChart"].forEach(id => {
        const el = document.getElementById(id);
        if (el) delete el.dataset.drawn;
      });
      renderAllSystemChartsAndBalance();
    }, 100);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  upgradeAllIconsAndButtons();
  renderVisualPOSGrid();
  updateCheckoutButtonState();
  filterPurchaseSearchBox();

  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", () => {
      const savedImg = pendingProductImageBase64;
      setTimeout(async () => {
        if (savedImg && typeof appData !== "undefined" && appData.products?.length) {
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
    upgradeAllIconsAndButtons();
    renderVisualPOSGrid();
    updateCheckoutButtonState();
    renderAllSystemChartsAndBalance();
    filterPurchaseSearchBox();
  }, 1000);
});
// ==========================================
// جذب و ذخیره خودکار عکس واقعی اجناس از اینترنت (Wikimedia API)
// ==========================================

const DARI_TO_ENGLISH_KEYWORDS = {
  "شیر": "milk carton bottle",
  "قیماق": "clotted cream dairy",
  "پنیر": "cheese block",
  "ماست": "yogurt bowl",
  "مسکه": "butter",
  "روغن": "cooking oil bottle",
  "برنج": "rice grains",
  "آرد": "wheat flour",
  "چای": "tea leaves cup",
  "قهوه": "coffee beans",
  "بیسکویت": "biscuits cookies",
  "بسکویت": "biscuits cookies",
  "کیک": "sponge cake",
  "ساجق": "chewing gum",
  "آدامس": "chewing gum",
  "شکلات": "chocolate bar",
  "میوه": "fresh fruits",
  "سیب": "red apple",
  "انار": "pomegranate",
  "انگور": "grapes",
  "کیله": "banana",
  "مالته": "orange fruit",
  "سبزی": "fresh vegetables",
  "کچالو": "potatoes",
  "پیاز": "onions",
  "مربا": "fruit jam jar",
  "عسل": "honey jar",
  "ماینیس": "mayonnaise jar",
  "کیچیپ": "tomato ketchup bottle",
  "کیچپ": "tomato ketchup bottle",
  "سس": "sauce bottle",
  "ترشی": "pickles jar",
  "سرکه": "vinegar bottle",
  "رب": "tomato paste",
  "تون": "canned tuna",
  "ماهی": "fish food",
  "گوشت": "beef meat",
  "مرغ": "chicken meat",
  "پودر": "laundry detergent",
  "شوینده": "dishwashing liquid",
  "صابون": "soap bar",
  "شامپو": "shampoo bottle",
  "واسلین": "petroleum jelly",
  "دستمال": "tissue box",
  "نوشابه": "soda bottle",
  "جوس": "fruit juice",
  "آب": "water bottle",
  "تخم": "eggs",
  "بوره": "white sugar",
  "شکر": "white sugar",
  "نمک": "salt",
  "ماکارونی": "pasta spaghetti",
  "لوبیا": "kidney beans",
  "نخود": "chickpeas"
};

function translateProductNameForImageSearch(dariName) {
  const clean = String(dariName || "").trim().toLowerCase();
  for (const [faKey, enVal] of Object.entries(DARI_TO_ENGLISH_KEYWORDS)) {
    if (clean.includes(faKey)) return enVal;
  }
  return clean;
}

// جست‌وجوی خودکار عکس از بانک تصاویر Wikimedia
async function fetchAutoProductPhoto(productName) {
  try {
    const query = translateProductNameForImageSearch(productName);
    const apiHost = ["commons", "wikimedia", "org"].join(".");
    const url = `https://${apiHost}/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query + " filetype:bitmap")}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url&iiurlwidth=300&format=json&origin=*`;

    const res = await fetch(url);
    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) return "";

    for (const pageId of Object.keys(pages)) {
      const info = pages[pageId]?.imageinfo?.[0];
      if (info?.thumburl) return info.thumburl;
      if (info?.url) return info.url;
    }
    return "";
  } catch (e) {
    return "";
  }
}

// جذب خودکار عکس هنگام ثبت جنس جدید
document.addEventListener("DOMContentLoaded", () => {
  const pForm = document.getElementById("productForm");
  if (pForm) {
    pForm.addEventListener("submit", () => {
      setTimeout(async () => {
        if (typeof appData === "undefined" || !appData.products?.length) return;
        const latest = appData.products[appData.products.length - 1];
        if (latest && !latest.image) {
          const autoUrl = await fetchAutoProductPhoto(latest.name);
          if (autoUrl) {
            await updateRecord("products", { ...latest, image: autoUrl });
            await refreshApp();
          }
        }
      }, 1300);
    });
  }
});

// ۴. نمایش فقط عکس آپلودشده توسط خودتان (بدون جذب عکس اشتباه از اینترنت)
function getProductCardGraphic(product) {
  if (product.image && String(product.image).startsWith("data:image")) {
    return `<img src="${product.image}" alt="${safeText(product.name)}" class="pos-item-img" style="width:100%; height:84px; object-fit:cover; border-radius:10px; display:block; margin-bottom:7px;">`;
  }

  return `
    <div style="width:100%; height:80px; border-radius:10px; background:linear-gradient(135deg, rgba(16,185,129,0.14), rgba(10,16,29,0.95)); border:1px solid #263552; display:flex; flex-direction:column; align-items:center; justify-content:center; margin-bottom:7px; padding:6px;">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
      <span style="font-size:10px; color:#94a3b8; margin-top:4px;">بدون عکس</span>
    </div>`;
}

// ==========================================
// منطق هوشمند مشتریان/عمده‌فروشان + تبدیل سراسری تمام ایموجی‌ها به SVG مدرن
// ==========================================

function handleSmartCustomerSearch(val) {
  const q = String(val || "").trim().toLowerCase();
  const addBtn = document.getElementById("btnShowNewCustomerForm");
  const foundCard = document.getElementById("foundCustomerCard");
  const newForm = document.getElementById("customerForm");
  const tableFilter = document.getElementById("customerTableSearch");

  if (tableFilter) {
    tableFilter.value = val;
    if (typeof renderCustomers === "function") renderCustomers();
  }

  if (!q || typeof appData === "undefined") {
    if (addBtn) addBtn.style.display = "none";
    if (foundCard) foundCard.style.display = "none";
    return;
  }

  const match = appData.customers.find(c =>
    String(c.name || "").toLowerCase().includes(q) ||
    String(c.phone || "").toLowerCase().includes(q)
  );

  if (match) {
    if (addBtn) addBtn.style.display = "none";
    if (newForm) newForm.style.display = "none";
    if (foundCard) {
      foundCard.style.display = "block";
      document.getElementById("foundCustName").textContent = match.name;
      document.getElementById("foundCustPhone").textContent = match.phone || "ثبت نشده";
      document.getElementById("foundCustDebt").textContent = money(match.debt || 0);
      document.getElementById("debtCustomerId").value = match.id;
    }
  } else {
    if (foundCard) foundCard.style.display = "none";
    if (addBtn) addBtn.style.display = "inline-flex";
  }
}

function openQuickNewCustomerBox() {
  const q = document.getElementById("smartCustomerSearch")?.value.trim() || "";
  const newForm = document.getElementById("customerForm");
  if (!newForm) return;
  newForm.style.display = "block";
  if (/^\d+$/.test(q)) {
    document.getElementById("customerPhone").value = q;
  } else {
    document.getElementById("customerName").value = q;
  }
}

function handleSmartSupplierSearch(val) {
  const q = String(val || "").trim().toLowerCase();
  const addBtn = document.getElementById("btnShowNewSupplierForm");
  const foundCard = document.getElementById("foundSupplierCard");
  const newForm = document.getElementById("supplierForm");

  if (!q || typeof appData === "undefined") {
    if (addBtn) addBtn.style.display = "none";
    if (foundCard) foundCard.style.display = "none";
    return;
  }

  const match = appData.suppliers.find(s =>
    String(s.name || "").toLowerCase().includes(q) ||
    String(s.phone || "").toLowerCase().includes(q)
  );

  if (match) {
    if (addBtn) addBtn.style.display = "none";
    if (newForm) newForm.style.display = "none";
    if (foundCard) {
      foundCard.style.display = "block";
      document.getElementById("foundSuppName").textContent = match.name;
      document.getElementById("foundSuppPhone").textContent = match.phone || "ثبت نشده";
      document.getElementById("foundSuppDebt").textContent = money(match.debt || 0);
      document.getElementById("debtSupplierId").value = match.id;
    }
  } else {
    if (foundCard) foundCard.style.display = "none";
    if (addBtn) addBtn.style.display = "inline-flex";
  }
}

function openQuickNewSupplierBox() {
  const q = document.getElementById("smartSupplierSearch")?.value.trim() || "";
  const newForm = document.getElementById("supplierForm");
  if (!newForm) return;
  newForm.style.display = "block";
  if (/^\d+$/.test(q)) {
    document.getElementById("supplierPhone").value = q;
  } else {
    document.getElementById("supplierName").value = q;
  }
}

const GLOBAL_SVG_BADGE = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.2" style="vertical-align:middle; margin-left:6px; flex-shrink:0;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;

function replaceAllRemainingEmojisWithSVG() {
  document.querySelectorAll("h2, h3").forEach(el => {
    if (el.dataset.cleanedEmoji) return;
    const raw = el.innerHTML;
    const cleaned = raw.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]+\s*/u, "");
    if (cleaned !== raw) {
      el.innerHTML = GLOBAL_SVG_BADGE + cleaned;
    } else if (!el.querySelector("svg") && el.closest("section")) {
      el.innerHTML = GLOBAL_SVG_BADGE + raw;
    }
    el.dataset.cleanedEmoji = "yes";
  });

  document.querySelectorAll("button").forEach(btn => {
    if (btn.dataset.cleanedBtn || btn.querySelector("svg")) return;
    const txt = btn.textContent.trim();
    const cleaned = txt.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]+\s*/u, "");
    if (cleaned !== txt) {
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:middle; margin-left:5px;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${cleaned}</span>`;
    }
    btn.dataset.cleanedBtn = "yes";
  });

    const footerP = document.querySelector("footer p");
  if (footerP && !footerP.dataset.styled) {
    footerP.innerHTML = `
      <div style="display:inline-flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:10px; background:#121a2b; padding:10px 18px; border-radius:16px; border:1px solid #1e293b; color:#cbd5e1; font-size:12px;">
        <span style="display:inline-flex; align-items:center; gap:6px; color:#34d399; font-weight:bold;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          توسعه و پشتیبانی: Sirat Digital Services
        </span>
        <span>|</span>
        <a href="tel:+93787974040" dir="ltr" style="color:#38bdf8; text-decoration:none; font-weight:bold;">📞 +93 787 974 040</a>
        <span>|</span>
        <a href="https://wa.me" target="_blank" style="color:#10b981; text-decoration:none; font-weight:bold;">💬 واتساپ پشتیبانی</a>
        <span>|</span>
        <a href="mailto:zobin.sirat09@gmail.com" style="color:#fbbf24; text-decoration:none;">✉️ zobin.sirat09@gmail.com</a>
      </div>`;
    footerP.dataset.styled = "yes";
  }


}

function updateExtraBalanceCards() {
  if (typeof appData === "undefined" || !Array.isArray(appData.sales)) return;
  const totalSales = appData.sales.reduce((s, x) => s + Number(x.total || 0), 0);
  const totalCost = appData.sales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const totalExpenses = appData.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  const totalPurchases = appData.purchases.reduce((s, x) => s + Number(x.total || 0), 0);
  const netProfit = totalSales - totalCost - totalExpenses;

  const elPurch = document.getElementById("sumTotalPurchases");
  const elProfit = document.getElementById("sumGrandNetProfit");
  if (elPurch) elPurch.textContent = money(totalPurchases);
  if (elProfit) elProfit.textContent = money(netProfit);
}

Object.assign(MODERN_SVG_ICONS, {
  sumGrandNetProfit: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
  sumTotalPurchases: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`
});

setInterval(() => {
  replaceAllRemainingEmojisWithSVG();
  updateExtraBalanceCards();
}, 900);
// ==========================================
// ابزار آپلود و تغییر عکس برای اجناس ثبت‌شده (ذخیره دائمی)
// ==========================================
function renderQuickPhotoManagerBox() {
  const searchInput = document.getElementById("productTableSearch");
  if (!searchInput || document.getElementById("quickPhotoUploaderBox")) return;

  const box = document.createElement("div");
  box.id = "quickPhotoUploaderBox";
  box.className = "dashboard-box";
  box.style.marginBottom = "16px";
  box.innerHTML = `
    <h3>تنظیم یا تغییر عکس اجناس (یک بار آپلود کنید برای همیشه می‌ماند)</h3>
    <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
      <select id="photoTargetProductSelect" style="flex:1; min-width:200px;">
        <option value="">-- انتخاب جنس برای گذاشتن عکس --</option>
      </select>
      <input type="file" id="quickTargetPhotoInput" accept="image/*" style="flex:1; min-width:200px;" onchange="uploadPhotoForSelectedProduct(this)">
    </div>
  `;
  searchInput.parentNode.insertBefore(box, searchInput);
}

function syncPhotoManagerDropdown() {
  const sel = document.getElementById("photoTargetProductSelect");
  if (!sel || typeof appData === "undefined" || !Array.isArray(appData.products)) return;
  if (sel.options.length - 1 === appData.products.length) return;

  const currentVal = sel.value;
  sel.innerHTML = `<option value="">-- انتخاب جنس برای گذاشتن عکس --</option>` +
    appData.products.map(p => `<option value="${p.id}">${safeText(p.name)} ${p.image && String(p.image).startsWith("data:image") ? "(دارای عکس)" : ""}</option>`).join("");
  sel.value = currentVal;
}

function uploadPhotoForSelectedProduct(input) {
  const prodId = Number(document.getElementById("photoTargetProductSelect")?.value || 0);
  if (!prodId) {
    input.value = "";
    return alert("ابتدا از لیست، نام جنس مورد نظر را انتخاب کنید!");
  }

  const file = input.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = async function () {
      const canvas = document.createElement("canvas");
      const maxSize = 260;
      let w = img.width, h = img.height;
      if (w > h && w > maxSize) { h *= maxSize / w; w = maxSize; }
      else if (h > maxSize) { w *= maxSize / h; h = maxSize; }
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);

      const base64Img = canvas.toDataURL("image/jpeg", 0.78);
      const product = appData.products.find(p => Number(p.id) === prodId);
      if (product) {
        await updateRecord("products", { ...product, image: base64Img });
        input.value = "";
        alert(`عکس جنس «${product.name}» با موفقیت ذخیره شد!`);
        await refreshApp();
        if (typeof renderVisualPOSGrid === "function") renderVisualPOSGrid();
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

setInterval(() => {
  renderQuickPhotoManagerBox();
  syncPhotoManagerDropdown();
}, 1000);
// ==========================================
// ۱. سیستم صدای حرفه‌ای (اسکن بارکد و ثبت موفق) بدون نیاز به فایل صوتی
// ==========================================
const ShopAudioFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },
  playBeep() {
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1050, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch (e) {}
  },
  playSuccess() {
    try {
      this.init();
      [587.33, 880].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.1);
        gain.gain.setValueAtTime(0.14, this.ctx.currentTime + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.1 + 0.22);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + i * 0.1);
        osc.stop(this.ctx.currentTime + i * 0.1 + 0.22);
      });
    } catch (e) {}
  }
};

// اتصال صدا به دکمه‌های ثبت، لاگین و انتخاب کارت اجناس
document.addEventListener("submit", () => ShopAudioFX.playSuccess());
document.addEventListener("click", e => {
  if (e.target.closest(".pos-item-card")) ShopAudioFX.playBeep();
  const btn = e.target.closest("button");
  if (btn && btn.type === "submit") ShopAudioFX.playSuccess();
});

// ==========================================
// ۲. موتور ترجمه کامل و سراسری کل سیستم (دری <-> English + تغییر جهت RTL/LTR)
// ==========================================
let currentAppLang = "fa";

const FULL_DARI_TO_ENGLISH = {
  // سرصفحه، ورود و منوها
  "ورود به سیستم سوپرمارکیت بلال": "Login to Belal Supermarket System",
  "سوپرمارکیت بلال": "Belal Supermarket",
  "سیستم جامع مدیریت فروشگاه، گدام و حسابداری | Sirat Digital Services": "Complete Store, Warehouse & Accounting System | Sirat Digital Services",
  "سیستم مدیریت سوپرمارکیت بلال | Sirat Digital Services": "Belal Supermarket Management System | Sirat Digital Services",
  "ورود به سیستم": "Login to System",
  "باز کردن منوی بخش‌های سیستم": "Open System Menu",
  "بستن منوی بخش‌های سیستم": "Close System Menu",
  "بستن منو": "Close Menu",
  "داشبورد": "Dashboard",
  "بیلانس و مجموع کل": "Grand Balance",
  "اجناس": "Products",
  "خرید عمده": "Purchases",
  "فروش": "Sales POS",
  "مشتریان": "Customers",
  "عمده‌فروشان": "Suppliers",
  "گدام": "Warehouse",
  "صندوق و سرمایه": "Capital & Cash",
  "مصارف": "Expenses",
  "حسابداری": "Accounting",
  "گزارش‌ها": "Reports",
  "تنظیمات": "Settings",
  "خروج": "Logout",

  // عنوان‌های تمام پنل‌ها و بخش‌ها
  "داشبورد مدیریتی فروشگاه": "Store Management Dashboard",
  "بیلانس جامع و مجموع کل فروشگاه": "Comprehensive Store Grand Balance",
  "مدیریت اجناس فروشگاه": "Store Products Management",
  "ثبت خرید عمده از شرکت‌ها": "Record Wholesale Purchases",
  "صندوق فروش سریع و تصویری": "Fast Visual Sales POS",
  "مدیریت مشتریان و دریافت قرضه": "Customers & Debt Collection",
  "مدیریت عمده‌فروشان و پرداخت بدهی": "Suppliers & Debt Payment",
  "مدیریت گدام و انبار": "Warehouse & Inventory",
  "صندوق و سرمایه": "Cash Box & Capital",
  "ثبت مصارف روزانه فروشگاه": "Daily Store Expenses",
  "حسابداری فروشگاه": "Store Accounting",
  "گزارش‌های فروشگاه": "Store Reports",
  "تنظیمات و پشتیبان‌گیری سیستم": "System Settings & Backup",

  // کارت‌های داشبورد و بیلانس
  "فروش امروز": "Today's Sales",
  "مفاد خالص امروز": "Today's Net Profit",
  "مفاد خالص کل": "Total Net Profit",
  "ارزش موجودی گدام": "Warehouse Stock Value",
  "خرید امروز": "Today's Purchases",
  "مصارف امروز": "Today's Expenses",
  "قرض مشتریان (طلب ما)": "Customer Debts (Receivable)",
  "بدهی عمده‌فروشان": "Supplier Debts (Payable)",
  "تعداد اجناس": "Total Products",
  "تعداد مشتریان": "Total Customers",
  "تعداد کل بل‌های فروش": "Total Sales Invoices",
  "مجموع عمومی فروش (کل)": "Total Overall Sales",
  "مجموع مفاد خالص کل": "Total Overall Net Profit",
  "مجموع کل خریدهای عمده": "Total Wholesale Purchases",
  "مجموع باقیداری مشتریان (طلب ما)": "Total Customer Debts",
  "مجموع باقیداری دوکان (قرض عمده‌فروشان)": "Total Supplier Debts",
  "مجموع مصارف دوکان": "Total Store Expenses",
  "مجموع مصارف + بدهی عمده‌فروشان": "Expenses + Supplier Debts",
  "ارزش کل سرمایه گدام": "Total Warehouse Value",

  // عنوان‌های چارت‌ها و هشدارها
  "نمودار مقایسه مالی و عملکرد فروشگاه": "Financial & Performance Chart",
  "نمودار تحلیلی دایره‌ای و میله‌ای بیلانس کل": "Grand Balance Analytical Chart",
  "نمودار ستونی پرفروش‌ترین اجناس و فروش‌ها": "Top Sales Column Chart",
  "نمودار مقایسه پرداخت نقدی و باقی‌مانده قرض در خریدهای عمده": "Wholesale Cash vs Debt Chart",
  "نمودار بیشترین باقیداری مشتریان": "Top Customer Debts Chart",
  "نمودار ارزش سرمایه اجناس در گدام": "Warehouse Stock Value Chart",
  "نمودار دسته‌بندی مصارف فروشگاه": "Store Expenses Breakdown Chart",
  "هشدار تاریخ انقضا (کمتر از ۳۰ روز)": "Expiry Alert (Under 30 Days)",
  "هشدار موجودی کم (نیاز به سفارش)": "Low Stock Alert (Reorder Needed)",
  "آخرین فروش‌های ثبت‌شده": "Recent Recorded Sales",

  // پنل اجناس و اکسل
  "نام جنس": "Product Name",
  "بارکد (اسکن با کمره یا بارکدخوان)": "Barcode (Camera or Scanner)",
  "اسکن کمره": "Camera Scan",
  "مارک یا برند (اختیاری)": "Brand (Optional)",
  "واحد جنس": "Product Unit",
  "قیمت خرید هر واحد (افغانی)": "Purchase Cost per Unit (AFN)",
  "قیمت فروش هر واحد (افغانی)": "Selling Price per Unit (AFN)",
  "موجودی فعلی در دوکان": "Current Stock Quantity",
  "ارزش کل سرمایه این جنس در گدام:": "Total Stock Capital Value:",
  "حداقل موجودی (برای هشدار)": "Minimum Stock Alert",
  "تاریخ انقضا (اختیاری)": "Expiry Date (Optional)",
  "محل نگهداری یا شماره قفسه (اختیاری)": "Shelf / Location (Optional)",
  "عکس جنس (اختیاری - از گالری یا کمره انتخاب کنید)": "Product Photo (Optional - Gallery or Camera)",
  "ثبت جنس": "Save Product",
  "ورود گروهی اجناس از فایل اکسل (CSV)": "Bulk Import Products from Excel (CSV)",
  "دانلود فایل نمونه اکسل (CSV)": "Download Sample Excel (CSV)",
  "بارگذاری و ثبت یکجای اجناس": "Upload & Import All Products",
  "جست‌وجوی سریع در لیست اجناس": "Quick Search in Products List",
  "تنظیم یا تغییر عکس اجناس (یک بار آپلود کنید برای همیشه می‌ماند)": "Set or Change Product Photo (Upload Once)",

  // پنل خرید عمده
  "ثبت به عنوان جنس جدید (قبلاً در لیست نیست)": "Register as New Product (Not in List)",
  "جست‌وجو یا اسکن بارکد جنس موجود": "Search or Scan Existing Product",
  "اسکن": "Scan",
  "نام جنس جدید": "New Product Name",
  "بارکد (اختیاری)": "Barcode (Optional)",
  "برند (اختیاری)": "Brand (Optional)",
  "قیمت فروش هر واحد به مشتری (افغانی)": "Selling Price to Customer (AFN)",
  "تعداد خرید": "Purchase Quantity",
  "نام عمده‌فروش / شرکت (تایپ کنید یا از لیست انتخاب کنید)": "Supplier / Company Name",
  "شماره بل / فاکتور عمده‌فروش (اختیاری)": "Supplier Invoice No. (Optional)",
  "تاریخ خرید": "Purchase Date",
  "مبلغ پرداخت‌شده نقدی فعلی (افغانی)": "Cash Paid Now (AFN)",
  "مجموع کل خرید:": "Total Purchase Amount:",
  "مبلغ باقی‌مانده (قرض ما به عمده‌فروش):": "Remaining Balance (Supplier Debt):",
  "ثبت خرید عمده": "Save Wholesale Purchase",

  // پنل فروش و سبد خرید
  "انتخاب سریع اجناس (روی کارت لمس کنید یا بارکد بزنید)": "Quick Product Selection (Tap Card or Scan Barcode)",
  "اسکن بارکد": "Scan Barcode",
  "جنس در لیست نیست؟ ثبت سریع همین‌جا": "Not in List? Quick Add Here",
  "ثبت و افزودن به سبد": "Save & Add to Cart",
  "سبد خرید فعلی مشتری": "Current Customer Cart",
  "سبد خرید خالی است.": "Cart is empty.",
  "تخفیف کل بل (افغانی)": "Total Bill Discount (AFN)",
  "نام مشتری (برای نسیه/نیمه الزامی است)": "Customer Name (Required for Credit/Partial)",
  "شماره واتساپ مشتری (برای ارسال بل - اختیاری)": "Customer WhatsApp (Optional)",
  "نوع پرداخت": "Payment Type",
  "-- ابتدا نوع پرداخت را انتخاب کنید --": "-- Select Payment Type First --",
  "نقدی (کل مبلغ نقد دریافت می‌شود -> به صندوق می‌رود)": "Cash (Full amount paid -> Goes to Cash Box)",
  "نسیه (کل مبلغ قرض می‌ماند -> به قرض مشتری می‌رود)": "Credit (Full amount remains as Customer Debt)",
  "نیمه (بخشی نقد و بخشی قرض می‌ماند)": "Partial (Part Cash & Part Debt)",
  "مبلغ پرداخت‌شده نقدی همین الان (افغانی)": "Cash Paid Right Now (AFN)",
  "تاریخ وعده پرداخت مشتری (سررسید قرض)": "Customer Payment Due Date",
  "ثبت نهایی فروش، ارسال واتساپ و چاپ بل": "Complete Sale, WhatsApp & Print",
  "تاریخچه فروش‌ها": "Sales History",

  // پنل مشتریان و عمده‌فروشان
  "جست‌وجوی مشتری یا ثبت مشتری جدید": "Search Customer or Add New",
  "افزودن مشتری جدید": "Add New Customer",
  "مبلغ پرداختی برای تسویه قرض (افغانی)": "Debt Payment Amount (AFN)",
  "ثبت دریافت پول قرضه": "Record Debt Payment",
  "نام و تخلص مشتری جدید": "New Customer Full Name",
  "شماره تماس / واتساپ": "Phone / WhatsApp Number",
  "آدرس یا ملاحظات (اختیاری)": "Address or Notes (Optional)",
  "ثبت مشتری جدید در سیستم": "Save New Customer",
  "جست‌وجوی عمده‌فروش یا ثبت شرکت جدید": "Search Supplier or Add New Company",
  "افزودن عمده‌فروش جدید": "Add New Supplier",
  "مبلغ پرداختی به عمده‌فروش (افغانی)": "Payment Amount to Supplier (AFN)",
  "ثبت پرداخت بدهی": "Record Debt Payment",
  "نام عمده‌فروش یا شرکت جدید": "New Supplier / Company Name",
  "شماره تماس": "Phone Number",
  "آدرس یا نوع اجناس (اختیاری)": "Address or Product Type (Optional)",
  "ثبت عمده‌فروش جدید": "Save New Supplier",

  // پنل گدام، صندوق، مصارف، حسابداری، گزارش‌ها و تنظیمات
  "انتخاب جنس": "Select Product",
  "نوع تغییر گدام": "Inventory Adjustment Type",
  "ضایعات / تاریخ‌گذشته (کاهش موجودی)": "Damaged / Expired (Decrease Stock)",
  "برگشت از فروش / مرجوعی مشتری (افزایش موجودی)": "Customer Return (Increase Stock)",
  "تعداد": "Quantity",
  "علت یا توضیح": "Reason or Note",
  "ثبت در گدام": "Record in Warehouse",
  "موجودیت فعلی اجناس در گدام": "Current Warehouse Stock",
  "موجودی فعلی اجناس در گدام": "Current Warehouse Stock",
  "تاریخچه ورود و خروج گدام (آخرین ۳۰ حرکت)": "Warehouse Movement History (Last 30)",
  "شرح دریافت یا پرداخت": "Income or Expense Description",
  "نوع حرکت مالی": "Transaction Type",
  "دریافت پول (افزایش صندوق)": "Cash In (Increase Cash Box)",
  "پرداخت پول (کاهش صندوق)": "Cash Out (Decrease Cash Box)",
  "مبلغ (افغانی)": "Amount (AFN)",
  "ثبت حرکت صندوق": "Record Cash Transaction",
  "نوع مصرف": "Expense Category",
  "کرایه دوکان": "Shop Rent",
  "برق و آب": "Electricity & Water",
  "معاش کارمندان": "Staff Salary",
  "نان و چای روزانه": "Daily Food & Tea",
  "کرایه باربری": "Transport & Freight",
  "سایر مصارف": "Other Expenses",
  "شرح دقیق مصرف": "Expense Description",
  "مبلغ مصرف (افغانی)": "Expense Amount (AFN)",
  "ثبت مصرف": "Save Expense",
  "از تاریخ": "From Date",
  "تا تاریخ": "To Date",
  "نمایش کل تاریخ": "Show All Dates",
  "چاپ گزارش": "Print Report",
  "پشتیبان‌گیری و گزارش اکسل": "Backup & Excel Export",
  "دانلود فایل پشتیبان کامل (JSON)": "Download Full Backup (JSON)",
  "دانلود فایل اکسل فروش‌ها (CSV)": "Download Sales Excel (CSV)",
  "شروع مجدد سیستم (حذف اطلاعات آزمایشی)": "System Reset (Clear Test Data)",
  "پاک کردن کل اطلاعات و شروع از صفر": "Reset All Data & Start Fresh",

  // پیام‌ها و سرتیتر جدول‌ها
  "هنوز معلوماتی موجود نیست.": "No records available yet.",
  "هنوز فروشی ثبت نشده است.": "No sales recorded yet.",
  "هنوز خریدی ثبت نشده است.": "No purchases recorded yet.",
  "هنوز عمده‌فروشی ثبت نشده است.": "No suppliers recorded yet.",
  "هنوز حرکتی در گدام ثبت نشده است.": "No warehouse movements yet.",
  "معلوماتی ثبت نشده است.": "No records found.",
  "افغانی": "AFN",
  "عدد": "Pcs",
  "بسته": "Pack",
  "کارتن": "Carton",
  "کیلوگرام": "Kg",
  "گرام": "Gram",
  "لیتر": "Liter",
  "متر": "Meter",
  "حذف": "Delete",
  "ویرایش": "Edit"
};

const EN_TO_DARI_MAP = Object.fromEntries(
  Object.entries(FULL_DARI_TO_ENGLISH).map(([fa, en]) => [en, fa])
);

const PLACEHOLDER_MAP = {
  "ایمیل کاربر": "User Email",
  "رمز عبور": "Password",
  "نام، تخلص یا شماره تماس مشتری را تایپ کنید...": "Type customer name or phone...",
  "نام شرکت، عمده‌فروش یا شماره تماس را تایپ کنید...": "Type supplier name or phone...",
  "نام جنس را تایپ کنید یا بارکد بزنید...": "Type product name or barcode...",
  "نام جنس یا شماره بارکد را تایپ کنید...": "Type product name or barcode...",
  "نام جنس، بارکد یا برند را بنویسید...": "Search product name, barcode or brand...",
  "مشتری گذری (یا نام مشتری را تایپ کنید)": "Walk-in Customer (or type name)",
  "مثلاً: 0799123456": "e.g. 0799123456",
  "تعداد خرید": "Purchase quantity",
  "قیمت خرید هر واحد": "Unit purchase cost",
  "مبلغ پرداخت‌شده فعلی": "Cash paid now",
  "تعداد": "Quantity",
  "مبلغ": "Amount",
  "مبلغ مصرف": "Expense amount"
};

const REVERSE_PLACEHOLDER_MAP = Object.fromEntries(
  Object.entries(PLACEHOLDER_MAP).map(([fa, en]) => [en, fa])
);

function translateEntirePageDOM(targetLang) {
  const dict = targetLang === "en" ? FULL_DARI_TO_ENGLISH : EN_TO_DARI_MAP;
  const phDict = targetLang === "en" ? PLACEHOLDER_MAP : REVERSE_PLACEHOLDER_MAP;

  document.documentElement.dir = targetLang === "en" ? "ltr" : "rtl";
  document.documentElement.lang = targetLang === "en" ? "en" : "fa";

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (dict[trimmed]) {
      node.nodeValue = raw.replace(trimmed, dict[trimmed]);
    } else if (targetLang === "en" && trimmed.endsWith(" افغانی")) {
      node.nodeValue = raw.replace(" افغانی", " AFN");
    } else if (targetLang === "fa" && trimmed.endsWith(" AFN")) {
      node.nodeValue = raw.replace(" AFN", " افغانی");
    }
  }

  document.querySelectorAll("input[placeholder]").forEach(inp => {
    const ph = inp.placeholder.trim();
    if (phDict[ph]) {
      inp.placeholder = phDict[ph];
    } else if (targetLang === "en" && /[\u0600-\u06FF]/.test(ph)) {
      if (!inp.dataset.origFaPh) inp.dataset.origFaPh = ph;
      inp.placeholder = "Enter details...";
    } else if (targetLang === "fa" && inp.dataset.origFaPh) {
      inp.placeholder = inp.dataset.origFaPh;
    }
  });
}

function toggleSystemLanguage() {
  currentAppLang = currentAppLang === "fa" ? "en" : "fa";
  const langBtn = document.getElementById("sysLangToggleBtn");
  if (langBtn) langBtn.textContent = currentAppLang === "fa" ? "🌐 English" : "🌐 دری";

  translateEntirePageDOM(currentAppLang);
  if (typeof ShopAudioFX !== "undefined") ShopAudioFX.playBeep();
}

setInterval(() => {
  if (currentAppLang === "en") {
    translateEntirePageDOM("en");
  }
}, 600);


// ==========================================
// ۳. نوار متحرک زیر فوتر و پنجره معرفی «خدمات دیجیتلی سیرت»
// ==========================================
(function initSiratServicesTickerAndModal() {
  if (document.getElementById("devMarqueeBar")) return;

  const style = document.createElement("style");
  style.textContent = `
    .dev-ticker-wrap {
      width: 100%;
      background: linear-gradient(90deg, #090d16 0%, #0f172a 50%, #090d16 100%);
      border-top: 1px solid #1e293b;
      padding: 10px 0;
      overflow: hidden;
      cursor: pointer;
      margin-top: 12px;
    }
    .dev-ticker-wrap:hover {
      background: #131c2e;
      border-top-color: #10b981;
    }
    .dev-ticker-move {
      display: inline-block;
      white-space: nowrap;
      color: #34d399;
      font-size: 13px;
      font-weight: 700;
      animation: moveLeftToRight 22s linear infinite;
    }
    .dev-ticker-wrap:hover .dev-ticker-move {
      animation-play-state: paused;
    }
    @keyframes moveLeftToRight {
      0% { transform: translateX(-100vw); }
      100% { transform: translateX(100vw); }
    }
    .dev-about-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(5, 8, 15, 0.88);
      backdrop-filter: blur(8px);
      z-index: 9999;
      overflow-y: auto;
      padding: 20px 14px;
    }
    .dev-about-card {
      max-width: 620px;
      margin: 25px auto;
      background: #121a2b;
      border: 1px solid #263552;
      border-radius: 22px;
      padding: 24px 20px;
      color: #f8fafc;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75);
      direction: rtl;
      text-align: right;
    }
  `;
  document.head.appendChild(style);

  const ticker = document.createElement("div");
  ticker.id = "devMarqueeBar";
  ticker.className = "dev-ticker-wrap";
  ticker.innerHTML = `
    <div class="dev-ticker-move">
      ✨ طراحی و پشتیبانی سیستم‌های هوشمند فروشگاهی و حسابداری توسط خدمات دیجیتلی سیرت (Sirat Digital Services) — برای آشنایی با خدمات ما کلیک کنید ✨
    </div>
  `;
  ticker.onclick = () => {
    const modal = document.getElementById("devAboutModal");
    if (modal) modal.style.display = "block";
    ShopAudioFX.playBeep();
  };
  document.body.appendChild(ticker);

  const modal = document.createElement("div");
  modal.id = "devAboutModal";
  modal.className = "dev-about-overlay";
  modal.innerHTML = `
    <div class="dev-about-card">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #23304a; padding-bottom:14px; margin-bottom:16px;">
        <div>
          <h2 style="margin:0; font-size:19px; color:#34d399;">خدمات دیجیتلی سیرت (Sirat Digital Services)</h2>
          <p style="margin:4px 0 0; font-size:12.5px; color:#94a3b8;">ارائه‌دهنده راهکارهای نرم‌افزاری، فروشگاهی و دیجیتلی</p>
        </div>
        <button type="button" onclick="document.getElementById('devAboutModal').style.display='none'" style="background:rgba(239,68,68,0.18); color:#f87171; border:1px solid rgba(239,68,68,0.4); padding:7px 13px; border-radius:10px; font-weight:bold; cursor:pointer; margin:0;">✕ بستن</button>
      </div>

      <p style="font-size:14px; line-height:1.8; color:#e2e8f0;">
        <strong>خدمات دیجیتلی سیرت (Sirat Digital Services)</strong> به مدیریت <strong>احمد زوبین سیرت</strong>، در زمینه طراحی و پیاده‌سازی سیستم‌های مدرن فروشگاهی (POS)، مدیریت گدام، حسابداری اصناف، دیتابیس‌های ابری و وب‌سایت‌های تجاری فعالیت می‌کند تا کسب‌وکارها و فروشگاه‌ها بتوانند حساب و کتاب خود را به صورت دقیق، سریع و بدون خطا مدیریت نمایند.
      </p>

      <div style="background:#090e1a; border:1px solid #1e293b; border-radius:14px; padding:14px 16px; margin:16px 0;">
        <h3 style="margin:0 0 10px; font-size:15px; color:#38bdf8;">خدمات ما برای فروشگاه‌ها و شرکت‌ها</h3>
        <ul style="margin:0; padding-right:18px; color:#cbd5e1; font-size:13.5px; line-height:1.9;">
          <li>طراحی و نصب سیستم‌های مدیریت سوپرمارکیت، دواخانه و عمده‌فروشی</li>
          <li>اتصال سیستم فروش به بارکدخوان، کمره گوشی و ارسال بل در واتساپ</li>
          <li>ساخت دیتابیس‌های اختصاصی و سیستم‌های گزارش‌گیری مالی و انبارداری</li>
          <li>طراحی وب‌سایت و اپلیکیشن‌های تحت وب سازگار با موبایل و کامپیوتر</li>
        </ul>
      </div>

      <div style="background:#090e1a; border:1px solid #1e293b; border-radius:14px; padding:14px 16px; margin:16px 0; font-size:13.5px; line-height:1.9;">
        <h3 style="margin:0 0 8px; font-size:15px; color:#fbbf24;">ارتباط با خدمات دیجیتلی سیرت</h3>
        <div>📞 <strong>تماس و واتساپ:</strong> <a href="tel:+93787974040" dir="ltr" style="color:#38bdf8; text-decoration:none; font-weight:bold;">+93 787 974 040</a></div>
        <div>✉️ <strong>ایمیل:</strong> <a href="mailto:zobin.sirat09@gmail.com" style="color:#34d399; text-decoration:none;">zobin.sirat09@gmail.com</a></div>
        <div>🌐 <strong>وب‌سایت رسمی:</strong> <a href="https://google.com" target="_blank" style="color:#fbbf24; text-decoration:underline;">مشاهده وب‌سایت</a></div>
      </div>

      <button type="button" onclick="document.getElementById('devAboutModal').style.display='none'" style="width:100%; background:linear-gradient(135deg, #10b981 0%, #059669 100%); color:#fff; border:none; padding:12px; border-radius:12px; font-size:14px; font-weight:bold; cursor:pointer;">بازگشت به برنامه</button>
    </div>
  `;
  modal.onclick = e => {
    if (e.target === modal) modal.style.display = "none";
  };
  document.body.appendChild(modal);
})();

document.addEventListener("DOMContentLoaded", initTopStatusBar);
// ==========================================
// ابزار تغییر سریع نرخ خرید، نرخ فروش و موجودی اجناس (Price Updater)
// ==========================================
function renderQuickPriceUpdaterBox() {
  const searchInput = document.getElementById("productTableSearch");
  if (!searchInput || document.getElementById("quickPriceUpdaterBox")) return;

  const box = document.createElement("div");
  box.id = "quickPriceUpdaterBox";
  box.className = "dashboard-box";
  box.style.marginBottom = "16px";
  box.style.border = "1px solid rgba(56, 189, 248, 0.4)";
  box.innerHTML = `
    <h3 style="color:#38bdf8;">تغییر سریع نرخ خرید، نرخ فروش و موجودی جنس</h3>
    <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:end;">
      <div style="flex:2; min-width:200px;">
        <label for="priceEditProductSelect">انتخاب جنس یا اسکن بارکد</label>
        <select id="priceEditProductSelect" onchange="loadSelectedProductPrices(this.value)">
          <option value="">-- انتخاب جنس برای تغییر نرخ --</option>
        </select>
      </div>
      <div style="flex:1; min-width:120px;">
        <label for="priceEditCostInput">نرخ خرید جدید</label>
        <input id="priceEditCostInput" type="number" min="0" step="0.01" placeholder="نرخ خرید">
      </div>
      <div style="flex:1; min-width:120px;">
        <label for="priceEditSellInput">نرخ فروش جدید</label>
        <input id="priceEditSellInput" type="number" min="0" step="0.01" placeholder="نرخ فروش">
      </div>
      <div style="flex:1; min-width:110px;">
        <label for="priceEditQtyInput">موجودی فعلی</label>
        <input id="priceEditQtyInput" type="number" min="0" step="0.01" placeholder="تعداد">
      </div>
      <button type="button" onclick="saveUpdatedProductPrices()" style="background:linear-gradient(135deg, #0284c7, #0369a1); margin-top:0; height:43px;">
        ذخیره نرخ جدید
      </button>
    </div>
  `;
  searchInput.parentNode.insertBefore(box, searchInput);
}

function syncPriceUpdaterDropdown() {
  const sel = document.getElementById("priceEditProductSelect");
  if (!sel || typeof appData === "undefined" || !Array.isArray(appData.products)) return;
  if (sel.options.length - 1 === appData.products.length) return;

  const currentVal = sel.value;
  sel.innerHTML = `<option value="">-- انتخاب جنس برای تغییر نرخ --</option>` +
    appData.products.map(p => `<option value="${p.id}">${safeText(p.name)} (فروش فعلی: ${p.price} افغانی)</option>`).join("");
  sel.value = currentVal;
}

window.loadSelectedProductPrices = function(prodId) {
  const p = (appData?.products || []).find(x => Number(x.id) === Number(prodId));
  if (!p) return;
  document.getElementById("priceEditCostInput").value = p.costPrice ?? 0;
  document.getElementById("priceEditSellInput").value = p.price ?? 0;
  document.getElementById("priceEditQtyInput").value = p.quantity ?? 0;
};

window.saveUpdatedProductPrices = async function() {
  const prodId = Number(document.getElementById("priceEditProductSelect")?.value || 0);
  if (!prodId) return alert("ابتدا نام جنس را از لیست انتخاب کنید.");

  const newCost = Number(document.getElementById("priceEditCostInput").value);
  const newSell = Number(document.getElementById("priceEditSellInput").value);
  const newQty = Number(document.getElementById("priceEditQtyInput").value);

  if (!Number.isFinite(newCost) || newCost < 0 || !Number.isFinite(newSell) || newSell <= 0) {
    return alert("لطفاً نرخ خرید و نرخ فروش معتبر وارد کنید.");
  }

  const product = appData.products.find(x => Number(x.id) === prodId);
  if (!product) return;

  await updateRecord("products", {
    ...product,
    costPrice: newCost,
    price: newSell,
    quantity: Number.isFinite(newQty) && newQty >= 0 ? newQty : product.quantity
  });

  if (typeof ShopAudioFX !== "undefined") ShopAudioFX.playSuccess();
  alert(`نرخ جدید برای «${product.name}» ثبت شد (نرخ فروش: ${newSell} افغانی).`);
  await refreshApp();
  if (typeof renderVisualPOSGrid === "function") renderVisualPOSGrid();
};

setInterval(() => {
  renderQuickPriceUpdaterBox();
  syncPriceUpdaterDropdown();
}, 1000);
