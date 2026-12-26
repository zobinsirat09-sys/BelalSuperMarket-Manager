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
// ماژول یکپارچه: نوار بالا، ترجمه کامل کل سیستم، صدا و تغییر سریع نرخ اجناس (v65)
// ==========================================
(function initAllSystemEnhancements() {
  // ۱. سیستم صدای اسکن و ثبت موفق
  window.ShopAudioFX = {
    ctx: null,
    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
    },
    playBeep() {
      try {
        this.init();
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(1050, this.ctx.currentTime);
        g.gain.setValueAtTime(0.12, this.ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);
        o.connect(g); g.connect(this.ctx.destination);
        o.start(); o.stop(this.ctx.currentTime + 0.09);
      } catch (e) {}
    },
    playSuccess() {
      try {
        this.init();
        [587.33, 880].forEach((f, i) => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = "triangle"; o.frequency.setValueAtTime(f, this.ctx.currentTime + i * 0.1);
          g.gain.setValueAtTime(0.14, this.ctx.currentTime + i * 0.1);
          g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.1 + 0.22);
          o.connect(g); g.connect(this.ctx.destination);
          o.start(this.ctx.currentTime + i * 0.1); o.stop(this.ctx.currentTime + i * 0.1 + 0.22);
        });
      } catch (e) {}
    }
  };

  document.addEventListener("submit", () => window.ShopAudioFX.playSuccess());
  document.addEventListener("click", e => {
    if (e.target.closest(".pos-item-card")) window.ShopAudioFX.playBeep();
  });

  // ۲. نوار بالای صفحه (تاریخ هجری شمسی و میلادی + آب و هوا + دکمه تغییر زبان)
  function createTopBar() {
    if (document.getElementById("topUtilityBar") || !document.body) return;

    const now = new Date();
    let shamsi = "۱۴۰۵";
    try {
      shamsi = new Intl.DateTimeFormat("fa-AF-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(now);
    } catch (e) {}
    const miladi = new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "short", day: "numeric" }).format(now);

    const bar = document.createElement("div");
    bar.id = "topUtilityBar";
    bar.style.cssText = "display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; background:#0b1220; border-bottom:1px solid #1e293b; padding:8px 16px; font-size:12px; color:#cbd5e1; position:relative; z-index:999;";
    bar.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
        <span style="background:#121a2b; padding:4px 10px; border-radius:8px; border:1px solid #1e293b; color:#34d399;">📅 <strong>هـ.ش:</strong> ${shamsi}</span>
        <span style="background:#121a2b; padding:4px 10px; border-radius:8px; border:1px solid #1e293b; color:#38bdf8;">🗓️ <strong>میلادی:</strong> ${miladi}</span>
        <span id="liveWeatherBadge" style="background:#121a2b; padding:4px 10px; border-radius:8px; border:1px solid #1e293b; color:#fbbf24;">🌤️ شبرغان: در حال دریافت...</span>
      </div>
      <div>
        <button type="button" id="sysLangToggleBtn" onclick="window.toggleSystemLanguage()" style="background:#10b981; color:#ffffff; border:none; padding:6px 14px; border-radius:8px; font-size:12px; font-weight:bold; cursor:pointer; margin:0;">🌐 English</button>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    const wHost = ["api", "open-meteo", "com"].join(".");
    fetch(`https://${wHost}/v1/forecast?latitude=36.665&longitude=65.752&current_weather=true`)
      .then(r => r.json())
      .then(d => {
        const t = d?.current_weather?.temperature;
        const wEl = document.getElementById("liveWeatherBadge");
        if (wEl && t !== undefined) wEl.innerHTML = `🌤️ شبرغان: <strong>${t}°C</strong>`;
      })
      .catch(() => {
        const wEl = document.getElementById("liveWeatherBadge");
        if (wEl) wEl.innerHTML = `🌤️ شبرغان (افغانستان)`;
      });
  }

  // ۳. دیکشنری جامع ترجمه تمام پنل‌ها، عنوان‌ها، لیبل‌ها، دکمه‌ها و گزینه‌ها
  let currentLang = "fa";
  const DICT_FA_EN = {
    "ورود به سیستم سوپرمارکیت بلال": "Login to Belal Supermarket",
    "سوپرمارکیت بلال": "Belal Supermarket",
    "سیستم جامع مدیریت فروشگاه، گدام و حسابداری | Sirat Digital Services": "Complete Store, Warehouse & Accounting System | Sirat Digital Services",
    "ورود به سیستم": "Login",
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
    "داشبورد مدیریتی فروشگاه": "Store Management Dashboard",
    "بیلانس جامع و مجموع کل فروشگاه": "Comprehensive Store Grand Balance",
    "مدیریت اجناس فروشگاه": "Store Products Management",
    "ثبت خرید عمده از شرکت‌ها": "Record Wholesale Purchases",
    "صندوق فروش سریع و تصویری": "Fast Visual Sales POS",
    "مدیریت مشتریان و دریافت قرضه": "Customers & Debt Collection",
    "مدیریت عمده‌فروشان و پرداخت بدهی": "Suppliers & Debt Payment",
    "مدیریت گدام و انبار": "Warehouse & Inventory",
    "ثبت مصارف روزانه فروشگاه": "Daily Store Expenses",
    "حسابداری فروشگاه": "Store Accounting",
    "گزارش‌های فروشگاه": "Store Reports",
    "تنظیمات و پشتیبان‌گیری سیستم": "System Settings & Backup",
    "فروش امروز": "Today's Sales",
    "مفاد خالص امروز": "Today's Net Profit",
    "مفاد خالص کل": "Total Net Profit",
    "ارزش موجودی گدام": "Warehouse Stock Value",
    "خرید امروز": "Today's Purchases",
    "مصارف امروز": "Today's Expenses",
    "قرض مشتریان (طلب ما)": "Customer Debts",
    "بدهی عمده‌فروشان": "Supplier Debts",
    "تعداد اجناس": "Total Products",
    "تعداد مشتریان": "Total Customers",
    "تعداد کل بل‌های فروش": "Total Invoices",
    "مجموع عمومی فروش (کل)": "Total Overall Sales",
    "مجموع مفاد خالص کل": "Total Net Profit",
    "مجموع کل خریدهای عمده": "Total Purchases",
    "مجموع باقیداری مشتریان (طلب ما)": "Total Customer Debts",
    "مجموع باقیداری دوکان (قرض عمده‌فروشان)": "Total Supplier Debts",
    "مجموع مصارف دوکان": "Total Expenses",
    "مجموع مصارف + بدهی عمده‌فروشان": "Expenses + Supplier Debts",
    "ارزش کل سرمایه گدام": "Total Warehouse Value",
    "تغییر سریع نرخ خرید، نرخ فروش و موجودی جنس": "Quick Update Purchase/Selling Price & Stock",
    "انتخاب جنس یا اسکن بارکد": "Select Product",
    "نرخ خرید جدید": "New Purchase Cost",
    "نرخ فروش جدید": "New Selling Price",
    "موجودی فعلی": "Current Stock",
    "ذخیره نرخ جدید": "Save New Price",
    "تنظیم یا تغییر عکس اجناس (یک بار آپلود کنید برای همیشه می‌ماند)": "Set or Change Product Photo",
    "نام جنس": "Product Name",
    "بارکد (اسکن با کمره یا بارکدخوان)": "Barcode",
    "مارک یا برند (اختیاری)": "Brand (Optional)",
    "واحد جنس": "Unit",
    "قیمت خرید هر واحد (افغانی)": "Purchase Cost (AFN)",
    "قیمت فروش هر واحد (افغانی)": "Selling Price (AFN)",
    "موجودی فعلی در دوکان": "Current Stock",
    "حداقل موجودی (برای هشدار)": "Minimum Stock",
    "تاریخ انقضا (اختیاری)": "Expiry Date (Optional)",
    "محل نگهداری یا شماره قفسه (اختیاری)": "Shelf Location (Optional)",
    "ثبت جنس": "Save Product",
    "ورود گروهی اجناس از فایل اکسل (CSV)": "Bulk Import Products (CSV)",
    "دانلود فایل نمونه اکسل (CSV)": "Download Sample CSV",
    "بارگذاری و ثبت یکجای اجناس": "Import CSV Products",
    "جست‌وجوی سریع در لیست اجناس": "Search Products List",
    "ثبت به عنوان جنس جدید (قبلاً در لیست نیست)": "Register as New Product",
    "جست‌وجو یا اسکن بارکد جنس موجود": "Search Existing Product",
    "تعداد خرید": "Purchase Quantity",
    "نام عمده‌فروش / شرکت (تایپ کنید یا از لیست انتخاب کنید)": "Supplier / Company Name",
    "شماره بل / فاکتور عمده‌فروش (اختیاری)": "Invoice No. (Optional)",
    "تاریخ خرید": "Purchase Date",
    "مبلغ پرداخت‌شده نقدی فعلی (افغانی)": "Cash Paid Now (AFN)",
    "ثبت خرید عمده": "Save Purchase",
    "انتخاب سریع اجناس (روی کارت لمس کنید یا بارکد بزنید)": "Quick Product Selection (Tap or Scan)",
    "اسکن بارکد": "Scan Barcode",
    "جنس در لیست نیست؟ ثبت سریع همین‌جا": "Quick Add Product Here",
    "سبد خرید فعلی مشتری": "Customer Cart",
    "سبد خرید خالی است.": "Cart is empty.",
    "تخفیف کل بل (افغانی)": "Bill Discount (AFN)",
    "نام مشتری (برای نسیه/نیمه الزامی است)": "Customer Name",
    "شماره واتساپ مشتری (برای ارسال بل - اختیاری)": "Customer WhatsApp (Optional)",
    "نوع پرداخت": "Payment Type",
    "ثبت نهایی فروش، ارسال واتساپ و چاپ بل": "Complete Sale, WhatsApp & Print",
    "تاریخچه فروش‌ها": "Sales History",
    "جست‌وجوی مشتری یا ثبت مشتری جدید": "Search or Add New Customer",
    "افزودن مشتری جدید": "Add New Customer",
    "مبلغ پرداختی برای تسویه قرض (افغانی)": "Debt Payment Amount (AFN)",
    "ثبت دریافت پول قرضه": "Save Debt Payment",
    "جست‌وجوی عمده‌فروش یا ثبت شرکت جدید": "Search or Add New Supplier",
    "افزودن عمده‌فروش جدید": "Add New Supplier",
    "مبلغ پرداختی به عمده‌فروش (افغانی)": "Supplier Payment Amount (AFN)",
    "ثبت پرداخت بدهی": "Save Supplier Payment",
    "انتخاب جنس": "Select Product",
    "نوع تغییر گدام": "Adjustment Type",
    "تعداد": "Quantity",
    "علت یا توضیح": "Reason / Note",
    "ثبت در گدام": "Record in Warehouse",
    "موجودیت فعلی اجناس در گدام": "Current Warehouse Stock",
    "تاریخچه ورود و خروج گدام (آخرین ۳۰ حرکت)": "Warehouse History (Last 30)",
    "شرح دریافت یا پرداخت": "Description",
    "نوع حرکت مالی": "Transaction Type",
    "مبلغ (افغانی)": "Amount (AFN)",
    "ثبت حرکت صندوق": "Save Transaction",
    "نوع مصرف": "Expense Category",
    "شرح دقیق مصرف": "Expense Description",
    "مبلغ مصرف (افغانی)": "Expense Amount (AFN)",
    "ثبت مصرف": "Save Expense",
    "از تاریخ": "From Date",
    "تا تاریخ": "To Date",
    "نمایش کل تاریخ": "Show All Dates",
    "چاپ گزارش": "Print Report",
    "دانلود فایل پشتیبان کامل (JSON)": "Download Backup (JSON)",
    "دانلود فایل اکسل فروش‌ها (CSV)": "Download Sales CSV",
    "پاک کردن کل اطلاعات و شروع از صفر": "Reset All Data"
  };

  const DICT_EN_FA = Object.fromEntries(Object.entries(DICT_FA_EN).map(([k, v]) => [v, k]));

  function applyTranslation(lang) {
    const map = lang === "en" ? DICT_FA_EN : DICT_EN_FA;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.documentElement.lang = lang === "en" ? "en" : "fa";

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let n;
    while ((n = walker.nextNode())) {
      const raw = n.nodeValue;
      const t = raw.trim();
      if (!t || t.length < 2) continue;
      if (map[t]) {
        n.nodeValue = raw.replace(t, map[t]);
      } else if (lang === "en" && t.includes("افغانی")) {
        n.nodeValue = raw.replace(/افغانی/g, "AFN");
      } else if (lang === "fa" && t.includes("AFN")) {
        n.nodeValue = raw.replace(/AFN/g, "افغانی");
      }
    }
  }

  window.toggleSystemLanguage = function() {
    currentLang = currentLang === "fa" ? "en" : "fa";
    const btn = document.getElementById("sysLangToggleBtn");
    if (btn) btn.textContent = currentLang === "fa" ? "🌐 English" : "🌐 دری";
    applyTranslation(currentLang);
    window.ShopAudioFX.playBeep();
  };

  // ۴. باکس تغییر سریع نرخ خرید، نرخ فروش و موجودی در صفحه اجناس
  function ensurePriceUpdaterBox() {
    const target = document.getElementById("productTableSearch");
    if (!target || document.getElementById("quickPriceUpdaterBox")) return;

    const box = document.createElement("div");
    box.id = "quickPriceUpdaterBox";
    box.className = "dashboard-box";
    box.style.cssText = "margin-bottom:16px; border:1px solid rgba(56,189,248,0.45);";
    box.innerHTML = `
      <h3 style="color:#38bdf8;">تغییر سریع نرخ خرید، نرخ فروش و موجودی جنس</h3>
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:end;">
        <div style="flex:2; min-width:200px;">
          <label for="priceEditProductSelect">انتخاب جنس یا اسکن بارکد</label>
          <select id="priceEditProductSelect" onchange="window.loadSelectedProductPrices(this.value)">
            <option value="">-- انتخاب جنس برای تغییر نرخ --</option>
          </select>
        </div>
        <div style="flex:1; min-width:115px;">
          <label for="priceEditCostInput">نرخ خرید جدید</label>
          <input id="priceEditCostInput" type="number" min="0" step="0.01" placeholder="نرخ خرید">
        </div>
        <div style="flex:1; min-width:115px;">
          <label for="priceEditSellInput">نرخ فروش جدید</label>
          <input id="priceEditSellInput" type="number" min="0" step="0.01" placeholder="نرخ فروش">
        </div>
        <div style="flex:1; min-width:105px;">
          <label for="priceEditQtyInput">موجودی فعلی</label>
          <input id="priceEditQtyInput" type="number" min="0" step="0.01" placeholder="تعداد">
        </div>
        <button type="button" onclick="window.saveUpdatedProductPrices()" style="background:linear-gradient(135deg,#0284c7,#0369a1); margin-top:0; height:43px;">ذخیره نرخ جدید</button>
      </div>
    `;
    target.parentNode.insertBefore(box, target);
  }

  function syncPriceDropdown() {
    const sel = document.getElementById("priceEditProductSelect");
    if (!sel || typeof appData === "undefined" || !Array.isArray(appData.products)) return;
    if (sel.options.length - 1 === appData.products.length) return;
    const cur = sel.value;
    sel.innerHTML = `<option value="">-- انتخاب جنس برای تغییر نرخ --</option>` +
      appData.products.map(p => `<option value="${p.id}">${safeText(p.name)} (فروش: ${p.price})</option>`).join("");
    sel.value = cur;
  }

  window.loadSelectedProductPrices = function(id) {
    const p = (appData?.products || []).find(x => Number(x.id) === Number(id));
    if (!p) return;
    document.getElementById("priceEditCostInput").value = p.costPrice ?? 0;
    document.getElementById("priceEditSellInput").value = p.price ?? 0;
    document.getElementById("priceEditQtyInput").value = p.quantity ?? 0;
  };

  window.saveUpdatedProductPrices = async function() {
    const id = Number(document.getElementById("priceEditProductSelect")?.value || 0);
    if (!id) return alert("ابتدا نام جنس را از لیست انتخاب کنید.");
    const newCost = Number(document.getElementById("priceEditCostInput").value);
    const newSell = Number(document.getElementById("priceEditSellInput").value);
    const newQty = Number(document.getElementById("priceEditQtyInput").value);
    if (!Number.isFinite(newCost) || newCost < 0 || !Number.isFinite(newSell) || newSell <= 0) {
      return alert("لطفاً نرخ خرید و نرخ فروش معتبر وارد کنید.");
    }
    const p = appData.products.find(x => Number(x.id) === id);
    if (!p) return;
    await updateRecord("products", {
      ...p,
      costPrice: newCost,
      price: newSell,
      quantity: Number.isFinite(newQty) && newQty >= 0 ? newQty : p.quantity
    });
    window.ShopAudioFX.playSuccess();
    alert(`نرخ جدید برای «${p.name}» ثبت شد.`);
    await refreshApp();
    if (typeof renderVisualPOSGrid === "function") renderVisualPOSGrid();
  };

  // اجرای فوری و دوره‌ای ایمن
  createTopBar();
  ensurePriceUpdaterBox();
  setInterval(() => {
    createTopBar();
    ensurePriceUpdaterBox();
    syncPriceDropdown();
    if (currentLang === "en") applyTranslation("en");
  }, 800);
})();
// ==========================================
// ارتقای حرفه‌ای دکمه‌های گزارش‌ها، تنظیمات، ذخیره نرخ و حذف تولتیپ اعداد
// ==========================================
function upgradeProfessionalButtonsAndInputs() {
  // ۱. حذف پیام پیش‌فرض مرورگر (Please enter a number / valid value) روی کادرهای عددی
  document.querySelectorAll("input[type='number']").forEach(inp => {
    if (!inp.dataset.noTooltip) {
      inp.setAttribute("title", "");
      inp.addEventListener("invalid", e => e.preventDefault());
      inp.dataset.noTooltip = "yes";
    }
  });

  // ۲. ارتقای دکمه‌های اختصاصی با آیکون‌های گرافیکی SVG مدرن
  document.querySelectorAll("button").forEach(btn => {
    if (btn.dataset.proUpgraded) return;
    const oc = btn.getAttribute("onclick") || "";
    const txt = btn.textContent.trim();

    // دکمه ذخیره نرخ جدید
    if (oc.includes("saveUpdatedProductPrices")) {
      btn.className = "btn-pro-action btn-pro-blue";
      btn.style.height = "44px";
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg><span>ذخیره نرخ جدید</span>`;
      btn.dataset.proUpgraded = "yes";
    }
    // دکمه نمایش کل تاریخ در گزارش‌ها
    else if (oc.includes("reportStartDate")) {
      btn.className = "btn-pro-action btn-pro-slate";
      btn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg><span>نمایش کل تاریخ</span>`;
      btn.dataset.proUpgraded = "yes";
    }
    // دکمه چاپ گزارش
    else if (oc.includes("window.print")) {
      btn.className = "btn-pro-action btn-pro-emerald";
      btn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg><span>چاپ گزارش رسمی</span>`;
      btn.dataset.proUpgraded = "yes";
    }
    // دکمه دانلود فایل پشتیبان JSON
    else if (oc.includes("downloadBackupJSON")) {
      btn.className = "btn-pro-action btn-pro-blue";
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><span>دانلود فایل پشتیبان کامل (JSON)</span>`;
      btn.dataset.proUpgraded = "yes";
    }
    // دکمه دانلود فایل اکسل CSV
    else if (oc.includes("downloadSalesCSV")) {
      btn.className = "btn-pro-action btn-pro-emerald";
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg><span>دانلود فایل اکسل فروش‌ها (CSV)</span>`;
      btn.dataset.proUpgraded = "yes";
    }
    // دکمه پاک کردن کل اطلاعات و شروع از صفر
    else if (oc.includes("resetAllSystemData") || txt.includes("پاک کردن کل اطلاعات")) {
      btn.className = "btn-pro-action btn-pro-danger";
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg><span>پاک کردن کل اطلاعات و شروع از صفر</span>`;
      btn.dataset.proUpgraded = "yes";
    }
  });
}

setInterval(upgradeProfessionalButtonsAndInputs, 700);
// ==========================================
// بازگردانی و تثبیت نوار متحرک معرفی خدمات دیجیتلی سیرت زیر تمام پنل‌ها
// ==========================================
function ensureFixedBottomSiratTicker() {
  const old = document.getElementById("devMarqueeBar");
  if (old) old.remove();

  if (!document.getElementById("siratTickerStyle")) {
    const st = document.createElement("style");
    st.id = "siratTickerStyle";
    st.textContent = `
      .sirat-bottom-ticker {
        width: 100%;
        background: linear-gradient(90deg, #070b14 0%, #111c33 50%, #070b14 100%);
        border-top: 1px solid #1e293b;
        border-bottom: 1px solid #1e293b;
        padding: 11px 0;
        overflow: hidden;
        cursor: pointer;
        margin-top: 18px;
        position: relative;
        z-index: 50;
      }
      .sirat-bottom-ticker:hover {
        border-top-color: #10b981;
        background: #13203b;
      }
      .sirat-bottom-track {
        display: inline-block;
        white-space: nowrap;
        color: #34d399;
        font-size: 13.5px;
        font-weight: 700;
        padding-left: 100%;
        animation: siratSlideLTR 20s linear infinite;
      }
      .sirat-bottom-ticker:hover .sirat-bottom-track {
        animation-play-state: paused;
      }
      @keyframes siratSlideLTR {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `;
    document.head.appendChild(st);
  }

  const bar = document.createElement("div");
  bar.id = "devMarqueeBar";
  bar.className = "sirat-bottom-ticker";
  bar.innerHTML = `
    <div class="sirat-bottom-track">
      ✨ طراحی و پشتیبانی سیستم‌های هوشمند فروشگاهی و حسابداری توسط خدمات دیجیتلی سیرت (Sirat Digital Services) — برای آشنایی با خدمات ما کلیک کنید ✨
    </div>
  `;
  bar.onclick = () => {
    const modal = document.getElementById("devAboutModal");
    if (modal) {
      modal.style.display = "block";
    } else {
      window.open("https://google.com", "_blank");
    }
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  const footer = document.querySelector("footer");
  if (footer && footer.parentNode) {
    footer.parentNode.insertBefore(bar, footer.nextSibling);
  } else {
    document.body.appendChild(bar);
  }
}

document.addEventListener("DOMContentLoaded", ensureFixedBottomSiratTicker);
setTimeout(ensureFixedBottomSiratTicker, 600);
// ==========================================
// رسم چارت ترکیبی ستونی-خطی + چارت دایره‌ای کامل (مطابق دیزاین تصویر)
// ==========================================
function renderDualModernCharts() {
  const dashBox = document.getElementById("animatedFinanceChart");
  if (!dashBox || typeof appData === "undefined" || !Array.isArray(appData.sales)) return;

  const totalSales = appData.sales.reduce((s, x) => s + Number(x.total || 0), 0);
  const totalExpenses = appData.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  const totalCost = appData.sales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const netProfit = Math.max(0, totalSales - totalCost - totalExpenses);

  // ساخت داده‌های ۷ روز یا ۷ فروش اخیر برای نمودار ستونی-خطی
  const recent = [...appData.sales].slice(-8);
  const points = recent.length
    ? recent.map((s, idx) => ({ label: `#${s.id || idx + 1}`, val: Number(s.total || 0) }))
    : [
        { label: "شنبه", val: 3500 },
        { label: "یکشنبه", val: 5200 },
        { label: "دوشنبه", val: 6800 },
        { label: "سه‌شنبه", val: 6100 },
        { label: "چهارشنبه", val: 8900 },
        { label: "پنج‌شنبه", val: 11200 },
        { label: "جمعه", val: 12450 }
      ];

  const maxV = Math.max(...points.map(p => p.val), 1);
  const svgW = 460, svgH = 210, padB = 28, padT = 28;
  const chartH = svgH - padB - padT;
  const stepX = svgW / points.length;

  let barsSVG = "";
  let linePoints = [];
  let dotsSVG = "";
  let labelsSVG = "";

  points.forEach((pt, i) => {
    const barH = Math.max(14, (pt.val / maxV) * (chartH * 0.78));
    const xCenter = i * stepX + stepX / 2;
    const barW = Math.min(28, stepX * 0.52);
    const barY = svgH - padB - barH;
    const lineY = barY - 16;

    barsSVG += `<rect x="${xCenter - barW / 2}" y="${barY}" width="${barW}" height="${barH}" rx="4" fill="#0ea5e9" opacity="0.92"></rect>`;
    linePoints.push(`${xCenter},${lineY}`);
    dotsSVG += `<circle cx="${xCenter}" cy="${lineY}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="2"></circle>`;
    labelsSVG += `<text x="${xCenter}" y="${svgH - 8}" text-anchor="middle" fill="#94a3b8" font-size="11">${safeText(pt.label)}</text>`;
  });

  const comboChartHTML = `
    <div style="background:#0f172a; border:1px solid #1e293b; border-radius:16px; padding:14px;">
      <h4 style="margin:0 0 10px; color:#38bdf8; font-size:14px;">روند فروش و رشد عواید</h4>
      <svg viewBox="0 0 ${svgW} ${svgH}" style="width:100%; height:auto; display:block;">
        <line x1="0" y1="${svgH - padB}" x2="${svgW}" y2="${svgH - padB}" stroke="#334155" stroke-width="1"></line>
        ${barsSVG}
        <polyline fill="none" stroke="#38bdf8" stroke-width="3" points="${linePoints.join(" ")}"></polyline>
        ${dotsSVG}
        ${labelsSVG}
      </svg>
    </div>
  `;

  // محاسبه زاویه‌های چارت دایره‌ای کامل (سبز: فروش، آبی: مصارف، نارنجی: مفاد خالص)
  const v1 = Math.max(totalSales, 1);
  const v2 = Math.max(totalExpenses, 0);
  const v3 = Math.max(netProfit, 0);
  const sum = v1 + v2 + v3;

  const deg1 = (v1 / sum) * 360;
  const deg2 = deg1 + (v2 / sum) * 360;

  const pieChartHTML = `
    <div style="background:#0f172a; border:1px solid #1e293b; border-radius:16px; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
      <h4 style="margin:0 0 12px; color:#f8fafc; font-size:14px; align-self:flex-start;">توزیع مالی فروشگاه</h4>
      <div style="width:165px; height:165px; border-radius:50%; background:conic-gradient(#0ea5e9 0deg ${deg1}deg, #10b981 ${deg1}deg ${deg2}deg, #f97316 ${deg2}deg 360deg); border:3px solid #1e293b; box-shadow:0 8px 22px rgba(0,0,0,0.45);"></div>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px; font-size:12px;">
        <span style="display:flex; align-items:center; gap:5px;"><i style="width:10px; height:10px; background:#0ea5e9; border-radius:2px; display:inline-block;"></i>فروش کل</span>
        <span style="display:flex; align-items:center; gap:5px;"><i style="width:10px; height:10px; background:#10b981; border-radius:2px; display:inline-block;"></i>مصارف</span>
        <span style="display:flex; align-items:center; gap:5px;"><i style="width:10px; height:10px; background:#f97316; border-radius:2px; display:inline-block;"></i>مفاد خالص</span>
      </div>
    </div>
  `;

  dashBox.className = "dual-charts-grid";
  dashBox.innerHTML = comboChartHTML + pieChartHTML;
}

setInterval(renderDualModernCharts, 1500);
// ==========================================
// نوار لوکس سه‌بعدی 3D: آب‌وهوای زنده با لوکیشن خودکار + کنترل صدا (Mute/Unmute) + شب/روز + زبان
// ==========================================
(function initLuxury3DTopBarAndAudioControl() {
  // حذف نوار ساده قبلی اگر وجود داشت
  const oldBar = document.getElementById("topUtilityBar");
  if (oldBar) oldBar.remove();

  // ۱. مدیریت وضعیت صدا (فعال یا بی‌صدا در کل برنامه)
  let isSystemMuted = localStorage.getItem("belal_sound_muted") === "true";

  // اتصال کنترل بی‌صدا به تمام صداهای سیستم
  if (window.ShopAudioFX) {
    const origBeep = window.ShopAudioFX.playBeep.bind(window.ShopAudioFX);
    const origSuccess = window.ShopAudioFX.playSuccess.bind(window.ShopAudioFX);
    window.ShopAudioFX.playBeep = function () {
      if (!isSystemMuted) origBeep();
    };
    window.ShopAudioFX.playSuccess = function () {
      if (!isSystemMuted) origSuccess();
    };
  }

  // پخش صدای ملایم هنگام کلیک روی دکمه‌ها (اگر سیستم بی‌صدا نباشد)
  document.addEventListener("click", e => {
    if (isSystemMuted) return;
    const btn = e.target.closest("button");
    if (btn && btn.id !== "soundMuteToggleBtn" && window.ShopAudioFX) {
      window.ShopAudioFX.playBeep();
    }
  });

  const SVG_ASSETS = {
    calShamsi: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.3"><rect x="3" y="4" width="18" height="18" rx="3"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    calMiladi: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.3"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    weather: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.3"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
    soundOn: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.3"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    soundOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.3"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.3"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>`,
    moon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.3"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    globe: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.3"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
  };

  window.toggleSystemSoundMute = function () {
    isSystemMuted = !isSystemMuted;
    localStorage.setItem("belal_sound_muted", isSystemMuted ? "true" : "false");
    updateSoundBtnUI();
    if (!isSystemMuted && window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  function updateSoundBtnUI() {
    const btn = document.getElementById("soundMuteToggleBtn");
    if (!btn) return;
    if (isSystemMuted) {
      btn.classList.add("muted-state");
      btn.innerHTML = `${SVG_ASSETS.soundOff}<span>بی‌صدا</span>`;
    } else {
      btn.classList.remove("muted-state");
      btn.innerHTML = `${SVG_ASSETS.soundOn}<span>صدادار</span>`;
    }
  }

  function updateThemeBtn3D() {
    const btn = document.getElementById("dayNightToggleBtn");
    if (!btn) return;
    const isDay = document.body.classList.contains("day-mode");
    btn.innerHTML = isDay
      ? `${SVG_ASSETS.moon}<span>حالت شب</span>`
      : `${SVG_ASSETS.sun}<span>حالت روز</span>`;
  }

  window.toggleDayNightTheme = function () {
    const isDay = document.body.classList.toggle("day-mode");
    localStorage.setItem("belal_theme_mode", isDay ? "day" : "night");
    updateThemeBtn3D();
    if (!isSystemMuted && window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  // ۲. تشخیص خودکار موقعیت مکانی (GPS یا IP) و دریافت آب‌وهوای زنده همان شهر
  function fetchLocationBasedWeather() {
    const wText = document.getElementById("liveWeatherText");
    if (!wText) return;

    const loadWeatherByCoords = (lat, lon, cityName) => {
      const wHost = ["api", "open-meteo", "com"].join(".");
      fetch(`https://${wHost}/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
        .then(r => r.json())
        .then(d => {
          const temp = d?.current_weather?.temperature;
          if (temp !== undefined) {
            wText.innerHTML = `${cityName}: <strong style="color:#fbbf24;">${temp}°C</strong>`;
          }
        })
        .catch(() => {
          wText.textContent = cityName;
        });
    };

    const fallbackToIPOrDefault = () => {
      const ipHost = ["ipapi", "co"].join(".");
      fetch(`https://${ipHost}/json/`)
        .then(r => r.json())
        .then(loc => {
          if (loc?.latitude && loc?.longitude) {
            loadWeatherByCoords(loc.latitude, loc.longitude, loc.city || "موقعیت شما");
          } else {
            loadWeatherByCoords(36.665, 65.752, "شبرغان");
          }
        })
        .catch(() => loadWeatherByCoords(36.665, 65.752, "شبرغان"));
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const { latitude, longitude } = pos.coords;
          const geoHost = ["nominatim", "openstreetmap", "org"].join(".");
          fetch(`https://${geoHost}/reverse?format=json&lat=${latitude}&lon=${longitude}`)
            .then(r => r.json())
            .then(g => {
              const city = g?.address?.city || g?.address?.town || g?.address?.state || "موقعیت شما";
              loadWeatherByCoords(latitude, longitude, city);
            })
            .catch(() => loadWeatherByCoords(latitude, longitude, "موقعیت شما"));
        },
        () => fallbackToIPOrDefault(),
        { timeout: 5000 }
      );
    } else {
      fallbackToIPOrDefault();
    }
  }

  // ۳. ساخت نوار سه‌بعدی لوکس در بالاترین نقطه صفحه
  function buildLuxury3DBar() {
    if (document.getElementById("proTopControlBar") || !document.body) return;
    const oldBar = document.getElementById("topUtilityBar");
    if (oldBar) oldBar.remove();

    const now = new Date();
    let shamsi = "۱۴۰۵";
    try {
      shamsi = new Intl.DateTimeFormat("fa-AF-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(now);
    } catch (e) {}
    const miladi = new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "short", day: "numeric" }).format(now);

    const bar = document.createElement("div");
    bar.id = "proTopControlBar";
    bar.innerHTML = `
      <div class="pro-info-group">
        <div class="pro-3d-badge">${SVG_ASSETS.calShamsi}<span>هـ.ش: ${shamsi}</span></div>
        <div class="pro-3d-badge">${SVG_ASSETS.calMiladi}<span>میلادی: ${miladi}</span></div>
        <div class="pro-3d-badge">${SVG_ASSETS.weather}<span id="liveWeatherText">در حال تشخیص موقعیت...</span></div>
      </div>

      <div class="pro-action-group">
        <button type="button" id="soundMuteToggleBtn" class="pro-3d-ctrl-btn" onclick="window.toggleSystemSoundMute()"></button>
        <button type="button" id="dayNightToggleBtn" class="pro-3d-ctrl-btn" onclick="window.toggleDayNightTheme()"></button>
        <button type="button" id="sysLangToggleBtn" class="pro-3d-ctrl-btn" onclick="window.toggleSystemLanguage()">${SVG_ASSETS.globe}<span>English</span></button>
      </div>
    `;

    document.body.insertBefore(bar, document.body.firstChild);

    if (localStorage.getItem("belal_theme_mode") === "day") {
      document.body.classList.add("day-mode");
    }
    updateSoundBtnUI();
    updateThemeBtn3D();
    fetchLocationBasedWeather();
  }

  buildLuxury3DBar();
  setInterval(buildLuxury3DBar, 800);
})();

// ==========================================
// دکمه یکپارچه «ادامه کارت‌ها» در داشبورد لپ‌تاپ و موبایل
// ==========================================
function ensureDashboardCardsDivider() {
  const cardsContainer = document.querySelector("#dashboard .cards");
  if (!cardsContainer || document.getElementById("dashboardCardsDivider")) return;

  const oldDiv = document.getElementById("mobileCardsDivider");
  if (oldDiv) oldDiv.remove();

  const divider = document.createElement("div");
  divider.id = "dashboardCardsDivider";
  divider.className = "dashboard-cards-divider";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.innerHTML = "⌄ ادامه کارت‌ها (ادامه داشبورد)";

  btn.onclick = function () {
    const isExpanded = cardsContainer.classList.toggle("expanded-cards");
    btn.innerHTML = isExpanded
      ? "⌃ بستن کارت‌های اضافی"
      : "⌄ ادامه کارت‌ها (ادامه داشبورد)";
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  divider.appendChild(btn);
  cardsContainer.parentNode.insertBefore(divider, cardsContainer.nextSibling);
}

ensureDashboardCardsDivider();
setInterval(ensureDashboardCardsDivider, 1000);
// ==========================================
// تکمیل امکانات قالب SmartMart: جست‌وجوی سرصفحه، زنگوله نوتیفیکیشن، تب‌های روزانه/هفتگی/ماهانه، پرفروش‌ها با عکس و تنظیمات جامع (v99)
// ==========================================
(function initSmartMartExperience() {
  // ۱. افزودن کادر جست‌وجوی سریع در سمت چپ سرصفحه (مقابل لوگو)
  function injectHeaderSearch() {
    const header = document.querySelector(".header");
    if (!header || document.getElementById("headerQuickSearchWrap")) return;

    const searchWrap = document.createElement("div");
    searchWrap.id = "headerQuickSearchWrap";
    searchWrap.className = "header-search-box";
    searchWrap.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.4" style="flex-shrink:0;">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input type="text" id="globalHeaderSearchInput" placeholder="جست‌وجوی سریع جنس، بارکد یا مشتری..." onkeyup="handleGlobalHeaderSearch(event, this.value)">
    `;
    header.appendChild(searchWrap);
  }

  window.handleGlobalHeaderSearch = function (e, val) {
    if (e.key !== "Enter") return;
    const q = String(val || "").trim();
    if (!q) return;

    if (typeof showPage === "function") showPage("products");
    const prodSearch = document.getElementById("productTableSearch");
    if (prodSearch) {
      prodSearch.value = q;
      if (typeof renderProducts === "function") renderProducts();
    }
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  // ۲. افزودن دکمه زنگوله نوتیفیکیشن + تمام‌صفحه به نوار بالای صفحه
  function enhanceTopBarWithNotifAndFullscreen() {
    const actionGroup = document.querySelector("#proTopControlBar .pro-action-group");
    if (!actionGroup || document.getElementById("headerNotifBellBtn")) return;

    const bellBtn = document.createElement("button");
    bellBtn.type = "button";
    bellBtn.id = "headerNotifBellBtn";
    bellBtn.className = "pro-3d-ctrl-btn";
    bellBtn.title = "اعلان‌ها و هشدارهای مهم سیستم";
    bellBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.3">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
      <span id="notifBellCounter" class="notif-badge-count">0</span>
    `;
    bellBtn.onclick = () => {
      const panel = document.getElementById("smartNotifDropdown");
      if (panel) panel.style.display = panel.style.display === "block" ? "none" : "block";
      if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
    };

    const fsBtn = document.createElement("button");
    fsBtn.type = "button";
    fsBtn.id = "headerFullscreenBtn";
    fsBtn.className = "pro-3d-ctrl-btn";
    fsBtn.title = "تمام‌صفحه (Fullscreen)";
    fsBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.3">
        <polyline points="15 3 21 3 21 9"></polyline>
        <polyline points="9 21 3 21 3 15"></polyline>
        <line x1="21" y1="3" x2="14" y2="10"></line>
        <line x1="3" y1="21" x2="10" y2="14"></line>
      </svg>
    `;
    fsBtn.onclick = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    };

    actionGroup.prepend(fsBtn);
    actionGroup.prepend(bellBtn);

    if (!document.getElementById("smartNotifDropdown")) {
      const drop = document.createElement("div");
      drop.id = "smartNotifDropdown";
      drop.style.cssText = "display:none; position:fixed; top:54px; left:18px; width:310px; max-width:92vw; background:#121a2b; border:1px solid #2a3b5c; border-radius:16px; padding:14px; z-index:9999; box-shadow:0 16px 40px rgba(0,0,0,0.65);";
      drop.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e293b; padding-bottom:8px; margin-bottom:10px;">
          <strong style="color:#fbbf24; font-size:13.5px;">🔔 اعلان‌ها و هشدارهای مهم</strong>
          <button type="button" onclick="document.getElementById('smartNotifDropdown').style.display='none'" style="background:transparent; color:#94a3b8; border:none; cursor:pointer; margin:0; padding:2px 6px;">✕</button>
        </div>
        <div id="smartNotifListContent" style="font-size:12.5px; line-height:1.7; max-height:260px; overflow-y:auto;"></div>
      `;
      document.body.appendChild(drop);
    }
  }

  function updateSystemNotifications() {
    if (typeof appData === "undefined" || !Array.isArray(appData.products)) return;
    const alerts = [];

    appData.products.forEach(p => {
      const qty = Number(p.quantity || 0);
      const min = Number(p.minStock || 5);
      if (qty <= 0) alerts.push(`🔴 اتمام موجودی: <strong>${safeText(p.name)}</strong> (۰ عدد)`);
      else if (qty <= min) alerts.push(`🟠 موجودی کم: <strong>${safeText(p.name)}</strong> (${qty} عدد باقی‌مانده)`);
    });

    (appData.customers || []).forEach(c => {
      if (Number(c.debt || 0) > 0) {
        alerts.push(`💳 طلب از مشتری: <strong>${safeText(c.name)}</strong> (${money(c.debt)})`);
      }
    });

    const badge = document.getElementById("notifBellCounter");
    const content = document.getElementById("smartNotifListContent");
    if (badge) badge.textContent = alerts.length;
    if (content) {
      content.innerHTML = alerts.length
        ? alerts.slice(0, 12).map(a => `<div style="padding:6px 8px; border-bottom:1px solid #1e293b;">${a}</div>`).join("")
        : "<p style='color:#34d399; margin:6px 0;'>✅ هیچ هشدار فوری وجود ندارد.</p>";
    }
  }

  // ۳. انتقال دکمه‌های زبان و حالت شب/روز به بخش «تنظیمات» و افزودن گزینه‌های هوشمند
  function moveControlsAndEnrichSettings() {
    const settingsSection = document.getElementById("settings");
    if (!settingsSection || document.getElementById("settingsAppearanceBox")) return;

    const langBtn = document.getElementById("sysLangToggleBtn");
    const themeBtn = document.getElementById("dayNightToggleBtn");

    const box = document.createElement("div");
    box.id = "settingsAppearanceBox";
    box.className = "dashboard-box";
    box.style.cssText = "margin-bottom:18px; border:1px solid rgba(16,185,129,0.4);";
    box.innerHTML = `
      <h3 style="margin-top:0; color:#34d399;">تنظیمات ظاهر، زبان و عملکرد سیستم</h3>
      <div id="settingsControlsSlot" style="display:flex; flex-wrap:wrap; gap:12px; align-items:center;"></div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-top:14px; padding-top:14px; border-top:1px solid #1e293b;">
        <label style="display:flex; align-items:center; justify-content:space-between; background:#090e1a; padding:10px 14px; border-radius:12px; border:1px solid #1e293b; cursor:pointer; margin:0;">
          <span>🔊 صدای کلیک و اسکنر</span>
          <input type="checkbox" ${localStorage.getItem("belal_sound_muted") !== "true" ? "checked" : ""} onchange="window.toggleSystemSoundMute()">
        </label>
        <label style="display:flex; align-items:center; justify-content:space-between; background:#090e1a; padding:10px 14px; border-radius:12px; border:1px solid #1e293b; cursor:pointer; margin:0;">
          <span>🖨️ باز شدن خودکار چاپ بل</span>
          <input type="checkbox" ${localStorage.getItem("belal_auto_print") === "true" ? "checked" : ""} onchange="localStorage.setItem('belal_auto_print', this.checked)">
        </label>
        <label style="display:flex; align-items:center; justify-content:space-between; background:#090e1a; padding:10px 14px; border-radius:12px; border:1px solid #1e293b; cursor:pointer; margin:0;">
          <span>🔔 هشدار موجودی کم و انقضا</span>
          <input type="checkbox" checked onchange="if(window.ShopAudioFX) window.ShopAudioFX.playBeep()">
        </label>
      </div>
    `;

    const firstH2 = settingsSection.querySelector("h2");
    if (firstH2 && firstH2.nextSibling) {
      settingsSection.insertBefore(box, firstH2.nextSibling);
    } else {
      settingsSection.prepend(box);
    }

    const slot = document.getElementById("settingsControlsSlot");
    if (themeBtn) {
      themeBtn.style.padding = "10px 18px";
      themeBtn.style.fontSize = "13.5px";
      slot.appendChild(themeBtn);
    }
    if (langBtn) {
      langBtn.style.padding = "10px 18px";
      langBtn.style.fontSize = "13.5px";
      slot.appendChild(langBtn);
    }
  }

  // ۴. ارتقای داشبورد (نمودار جمع‌وجور با تب روزانه/هفتگی/ماهانه + پرفروش‌ترین محصولات با عکس + هشدارهای ۳-۴ تایی با «بیشتر ببینید»)
  let currentChartRange = "daily";
  let showAllAlertsExpanded = false;

  window.setDashboardChartRange = function (range) {
    currentChartRange = range;
    renderSmartMartDashboardWidgets(true);
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  window.toggleExpandDashboardAlerts = function () {
    showAllAlertsExpanded = !showAllAlertsExpanded;
    renderSmartMartDashboardWidgets(true);
  };

  function renderSmartMartDashboardWidgets(forceRedraw) {
    const dashBox = document.getElementById("animatedFinanceChart");
    if (!dashBox || typeof appData === "undefined" || !Array.isArray(appData.sales)) return;
    if (dashBox.dataset.smartDone === currentChartRange && !forceRedraw) return;

    const salesCountMap = {};
    appData.sales.forEach(s => {
      (s.items || []).forEach(it => {
        const key = Number(it.productId);
        if (!salesCountMap[key]) salesCountMap[key] = { id: key, name: it.productName, qty: 0 };
        salesCountMap[key].qty += Number(it.quantity || 0);
      });
    });

    const topProducts = Object.values(salesCountMap)
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 4);

    const maxQty = Math.max(...topProducts.map(x => x.qty), 1);

    const topProductsHTML = `
      <div class="smart-widget-box" style="background:#0f172a; border:1px solid #1e293b; border-radius:16px; padding:14px;">
        <h4 style="margin:0 0 12px; color:#fbbf24; font-size:14.5px; display:flex; align-items:center; gap:6px;">
          ⭐ محصولات پرفروش فروشگاه
        </h4>
        ${topProducts.length ? topProducts.map(tp => {
          const prodObj = appData.products.find(p => Number(p.id) === tp.id);
          const imgSrc = (prodObj && prodObj.image && String(prodObj.image).startsWith("data:image")) ? prodObj.image : "";
          const pct = Math.min(100, Math.round((tp.qty / maxQty) * 100));
          return `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px; padding-bottom:8px; border-bottom:1px solid #1e293b;">
              ${imgSrc
                ? `<img src="${imgSrc}" style="width:40px; height:40px; border-radius:9px; object-fit:cover; border:1px solid #334155;">`
                : `<div style="width:40px; height:40px; border-radius:9px; background:#162036; display:flex; align-items:center; justify-content:center; color:#10b981; font-weight:bold; font-size:12px;">📦</div>`
              }
              <div style="flex:1; min-width:0;">
                <div style="display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:4px;">
                  <strong style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${safeText(tp.name)}</strong>
                  <span style="color:#34d399; font-weight:bold;">${tp.qty} عدد</span>
                </div>
                <div style="width:100%; height:6px; background:#1e293b; border-radius:99px; overflow:hidden;">
                  <div style="width:${pct}%; height:100%; background:linear-gradient(90deg,#0ea5e9,#10b981);"></div>
                </div>
              </div>
            </div>
          `;
        }).join("") : "<p style='color:#94a3b8; font-size:12.5px;'>هنوز فروشی برای رتبه‌بندی ثبت نشده است.</p>"}
      </div>
    `;

    const sliceCount = currentChartRange === "daily" ? 6 : (currentChartRange === "weekly" ? 12 : 20);
    const recentSales = [...appData.sales].slice(-sliceCount);
    const points = recentSales.length
      ? recentSales.map((s, idx) => ({ label: `#${s.id || idx + 1}`, val: Number(s.total || 0) }))
      : [{ label: "۱", val: 0 }, { label: "۲", val: 0 }, { label: "۳", val: 0 }];

    const maxV = Math.max(...points.map(p => p.val), 1);
    const svgW = 420, svgH = 165, padB = 24, padT = 22;
    const chartH = svgH - padB - padT;
    const stepX = svgW / points.length;
    let linePts = [], dots = "", labels = "";

    points.forEach((pt, i) => {
      const x = i * stepX + stepX / 2;
      const y = svgH - padB - Math.max(8, (pt.val / maxV) * chartH);
      linePts.push(`${x},${y}`);
      dots += `<circle cx="${x}" cy="${y}" r="4" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.8"></circle>`;
      labels += `<text x="${x}" y="${svgH - 6}" text-anchor="middle" fill="#94a3b8" font-size="10.5">${safeText(pt.label)}</text>`;
    });

    const chartCardHTML = `
      <div class="smart-widget-box" style="background:#0f172a; border:1px solid #1e293b; border-radius:16px; padding:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <h4 style="margin:0; color:#38bdf8; font-size:14.5px;">📈 نمودار فروش</h4>
          <div class="chart-period-tabs">
            <button type="button" class="${currentChartRange === 'daily' ? 'active-tab' : ''}" onclick="window.setDashboardChartRange('daily')">روزانه</button>
            <button type="button" class="${currentChartRange === 'weekly' ? 'active-tab' : ''}" onclick="window.setDashboardChartRange('weekly')">هفتگی</button>
            <button type="button" class="${currentChartRange === 'monthly' ? 'active-tab' : ''}" onclick="window.setDashboardChartRange('monthly')">ماهانه</button>
          </div>
        </div>
        <svg viewBox="0 0 ${svgW} ${svgH}" style="width:100%; height:165px; display:block;">
          <line x1="0" y1="${svgH - padB}" x2="${svgW}" y2="${svgH - padB}" stroke="#334155" stroke-width="1"></line>
          <polyline fill="none" stroke="#0ea5e9" stroke-width="3" points="${linePts.join(" ")}"></polyline>
          ${dots}
          ${labels}
        </svg>
      </div>
    `;

    dashBox.className = "smart-dashboard-grid";
    dashBox.innerHTML = chartCardHTML + topProductsHTML;
    dashBox.dataset.smartDone = currentChartRange;

    const lowStockList = document.getElementById("lowStockList");
    if (lowStockList) {
      const items = lowStockList.querySelectorAll("li, tr, div");
      if (items.length > 4) {
        items.forEach((el, idx) => {
          el.style.display = (!showAllAlertsExpanded && idx >= 4) ? "none" : "";
        });
        let moreBtn = document.getElementById("btnToggleMoreAlerts");
        if (!moreBtn) {
          moreBtn = document.createElement("button");
          moreBtn.id = "btnToggleMoreAlerts";
          moreBtn.type = "button";
          moreBtn.style.cssText = "margin-top:8px; background:rgba(56,189,248,0.14); color:#38bdf8; border:1px solid #38bdf8; border-radius:10px; padding:5px 14px; font-size:12px; font-weight:bold; cursor:pointer;";
          moreBtn.onclick = window.toggleExpandDashboardAlerts;
          lowStockList.parentNode.appendChild(moreBtn);
        }
        moreBtn.textContent = showAllAlertsExpanded ? "⌃ بستن لیست" : `⌄ بیشتر ببینید (${items.length} مورد)`;
      }
    }
  }

  setInterval(() => {
    injectHeaderSearch();
    enhanceTopBarWithNotifAndFullscreen();
    updateSystemNotifications();
    moveControlsAndEnrichSettings();
    renderSmartMartDashboardWidgets(false);
  }, 900);
})();
// ==========================================
// تثبیت قطعی نوار بالا (بدون چشمک زدن)، آیکون منوی موبایل و جست‌وجوی کنار لوگو (v110)
// ==========================================
(function stabilizeHeaderAndMenu() {
  // جلوگیری از ساخته شدن مجدد نوار قدیمی و چشمک زدن صفحه
  window.createTopBar = function () {};
  const oldTop = document.getElementById("topUtilityBar");
  if (oldTop) oldTop.remove();

  // اصلاح آیکون دکمه منوی موبایل (فقط آیکون سه خط منو، بدون تیک)
  const mobBtn = document.getElementById("mobileMenuBtn");
  if (mobBtn) {
    mobBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" style="vertical-align:middle; margin-left:6px;"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg><span>منوی بخش‌های سیستم</span>`;
  }

  // اطمینان از وجود کادر جست‌وجوی کوچک در همان سطر لوگو
  const header = document.querySelector(".header");
  if (header && !document.getElementById("headerQuickSearchWrap")) {
    const sw = document.createElement("div");
    sw.id = "headerQuickSearchWrap";
    sw.className = "header-search-box";
    sw.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.4" style="flex-shrink:0;">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input type="text" id="globalHeaderSearchInput" placeholder="جست‌وجوی سریع..." onkeyup="handleGlobalHeaderSearch(event, this.value)">
    `;
    header.appendChild(sw);
  }
})();
// ==========================================
// کوتاه کردن جدول‌های هشدار انقضا و موجودی کم به ۴ سطر + دکمه «بیشتر ببینید» (v115)
// ==========================================
function setupAlertTablesCollapse() {
  ["expiringList", "lowStockList"].forEach(id => {
    const container = document.getElementById(id);
    if (!container) return;
    const rows = container.querySelectorAll("tbody tr");
    const btnId = id + "_moreBtn";
    let btn = document.getElementById(btnId);

    if (rows.length > 4) {
      if (!btn) {
        btn = document.createElement("button");
        btn.id = btnId;
        btn.type = "button";
        btn.style.cssText = "margin-top:10px; background:rgba(56,189,248,0.15); color:#38bdf8; border:1px solid #38bdf8; border-radius:10px; padding:6px 16px; font-size:12px; font-weight:bold; cursor:pointer;";
        btn.onclick = function () {
          const isOpen = container.classList.toggle("show-all-rows");
          btn.textContent = isOpen ? "⌃ بستن لیست" : `⌄ بیشتر ببینید (${rows.length} مورد)`;
        };
        container.parentNode.appendChild(btn);
      }
      if (!container.classList.contains("show-all-rows")) {
        btn.textContent = `⌄ بیشتر ببینید (${rows.length} مورد)`;
      }
    } else if (btn) {
      btn.remove();
    }
  });

  // تثبیت نام شهر شبرغان در آب‌وهوا
  const wText = document.getElementById("liveWeatherText");
  if (wText && wText.textContent.includes("Baghlan")) {
    wText.innerHTML = wText.innerHTML.replace("Baghlan", "شبرغان");
  }
}

setInterval(setupAlertTablesCollapse, 800);
// ==========================================
// باز و بسته شدن دقیق منوی موبایل و مخفی ماندن در صفحه ورود (v118)
// ==========================================
window.toggleMobileMenu = function () {
  const menu = document.querySelector(".menu");
  const btn = document.getElementById("mobileMenuBtn");
  if (!menu) return;
  const isOpen = menu.classList.toggle("open-mobile");
  if (btn) {
    btn.querySelector("span").textContent = isOpen ? "بستن منو" : "منوی بخش‌های سیستم";
  }
};

document.addEventListener("click", e => {
  if (e.target.closest(".menu button")) {
    const menu = document.querySelector(".menu");
    const btn = document.getElementById("mobileMenuBtn");
    if (menu) menu.classList.remove("open-mobile");
    if (btn && btn.querySelector("span")) {
      btn.querySelector("span").textContent = "منوی بخش‌های سیستم";
    }
  }
});
// ==========================================
// مخفی‌سازی عناصر اضافی در صفحه ورود + چیدمان اختصاصی نوار بالا و فوتر موبایل (v122)
// ==========================================
(function manageLoginAndMobileLayout() {
  function syncLoginStateAndMobileMeta() {
    // ۱. تشخیص باز بودن صفحه ورود (Login)
    const loginSec = document.getElementById("loginSection");
    const isLoginVisible = loginSec && window.getComputedStyle(loginSec).display !== "none";
    document.body.classList.toggle("login-active", !!isLoginVisible);

    // ۲. برچسب‌گذاری چیپ‌های میلادی و آب‌وهوا در نوار بالا
    document.querySelectorAll("#proTopControlBar .pro-3d-badge").forEach(badge => {
      const txt = badge.textContent || "";
      if (txt.includes("میلادی")) badge.classList.add("badge-miladi");
      if (badge.querySelector("#liveWeatherText")) badge.classList.add("badge-weather");
    });

    // ۳. انتقال تاریخ میلادی و آب‌وهوا به انتهای فوتر (زیر ایمیل) برای نمایش در موبایل
    const footerBox = document.querySelector("footer p > div") || document.querySelector("footer p");
    const weatherEl = document.getElementById("liveWeatherText");
    if (footerBox && !document.getElementById("mobileFooterMetaBox")) {
      const miladiStr = new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "short", day: "numeric" }).format(new Date());
      const metaDiv = document.createElement("div");
      metaDiv.id = "mobileFooterMetaBox";
      metaDiv.className = "mobile-footer-meta";
      metaDiv.innerHTML = `
        <span>🗓️ میلادی: <strong>${miladiStr}</strong></span>
        <span>|</span>
        <span id="footerMobileWeather">🌤️ ${weatherEl ? weatherEl.textContent : "شبرغان"}</span>
      `;
      footerBox.appendChild(metaDiv);
    } else if (weatherEl && document.getElementById("footerMobileWeather")) {
      document.getElementById("footerMobileWeather").innerHTML = `🌤️ ${weatherEl.innerHTML}`;
    }

    // ۴. اضافه کردن دکمه ضربدر بستن در بالای منوی کشویی موبایل
    const menu = document.querySelector(".menu");
    if (menu && !document.getElementById("drawerCloseBtnMobile")) {
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.id = "drawerCloseBtnMobile";
      closeBtn.style.cssText = "background:rgba(239,68,68,0.16); color:#f87171; border:1px solid rgba(239,68,68,0.35); justify-content:center; margin-bottom:8px;";
      closeBtn.innerHTML = "✕ بستن منو";
      closeBtn.onclick = () => menu.classList.remove("open-mobile");
      menu.prepend(closeBtn);
    }
  }

  syncLoginStateAndMobileMeta();
  setInterval(syncLoginStateAndMobileMeta, 600);
})();
// ==========================================
// فعال‌سازی قطعی حالت شب/روز + عنوان سه‌بعدی «منوی اصلی» در لپ‌تاپ + تک‌دکمه بستن در موبایل (v128)
// ==========================================
(function fixThemeAndMenuHeaders() {
  const SUN_3D = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.4"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>`;
  const MOON_3D = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.4"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  function syncThemeButtonLabel() {
    const btn = document.getElementById("dayNightToggleBtn");
    if (!btn) return;
    const isDay = document.body.classList.contains("day-mode");
    btn.innerHTML = isDay ? `${MOON_3D}<span>حالت شب</span>` : `${SUN_3D}<span>حالت روز</span>`;
  }

  // تضمین کارکرد دکمه شب و روز در تمام صفحات (لپ‌تاپ و گوشی)
  document.addEventListener("click", e => {
    const tBtn = e.target.closest("#dayNightToggleBtn");
    if (!tBtn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const isDay = document.body.classList.toggle("day-mode");
    localStorage.setItem("belal_theme_mode", isDay ? "day" : "night");
    syncThemeButtonLabel();
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
  }, true);

  function cleanDuplicateMenuCloseAndAddTitle() {
    const menu = document.querySelector(".menu");
    if (!menu) return;

    // ۱. حذف دکمه اضافی و تکراری «بستن منو» داخل منو و نگه داشتن فقط یک دکمه
    const allBtns = Array.from(menu.querySelectorAll("button"));
    let keptOneClose = false;
    allBtns.forEach(b => {
      const txt = b.textContent.trim();
      if (txt.includes("بستن منو") || b.id === "drawerCloseBtnMobile") {
        if (!keptOneClose) {
          b.id = "drawerCloseBtnMobile";
          b.innerHTML = "✕ بستن منو";
          b.onclick = () => menu.classList.remove("open-mobile");
          keptOneClose = true;
        } else {
          b.remove();
        }
      }
    });

    // ۲. افزودن عنوان سه‌بعدی «منوی اصلی» با آیکون 3D در بالای منو (برای لپ‌تاپ)
    if (!document.getElementById("desktopMainMenuHeader")) {
      const titleBox = document.createElement("div");
      titleBox.id = "desktopMainMenuHeader";
      titleBox.className = "desktop-main-menu-title";
      titleBox.innerHTML = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.3">
          <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
          <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
          <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
          <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
        </svg>
        <span>منوی اصلی</span>
      `;
      menu.prepend(titleBox);
    }

    syncThemeButtonLabel();
  }

  cleanDuplicateMenuCloseAndAddTitle();
  setInterval(cleanDuplicateMenuCloseAndAddTitle, 800);
})();
// ==========================================
// موتور جست‌وجوی هوشمند و زنده سرصفحه (Live Global Search Dropdown) (v132)
// ==========================================
(function initLiveGlobalHeaderSearch() {
  function setupLiveSearchUI() {
    const wrap = document.getElementById("headerQuickSearchWrap");
    const input = document.getElementById("globalHeaderSearchInput");
    if (!wrap || !input || wrap.dataset.liveReady) return;

    wrap.style.position = "relative";
    wrap.dataset.liveReady = "yes";

    // حذف رویداد قدیمی که فقط با Enter کار می‌کرد
    input.removeAttribute("onkeyup");

    const dropdown = document.createElement("div");
    dropdown.id = "globalSearchResultsDropdown";
    dropdown.style.cssText = `
      display: none;
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      left: 0;
      min-width: 290px;
      max-height: 340px;
      overflow-y: auto;
      background: #121a2b;
      border: 1.5px solid #10b981;
      border-radius: 14px;
      padding: 8px;
      z-index: 99999;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.75);
    `;
    wrap.appendChild(dropdown);

    const PAGES_INDEX = [
      { id: "dashboard", title: "داشبورد مدیریتی", keywords: "داشبورد خانه اصلی dashboard" },
      { id: "summaryPage", title: "بیلانس و مجموع کل", keywords: "بیلانس مجموع کل مفاد balance" },
      { id: "products", title: "مدیریت اجناس", keywords: "اجناس کالا نرخ قیمت بارکد products" },
      { id: "purchases", title: "خرید عمده", keywords: "خرید عمده شرکت فاکتور purchases" },
      { id: "sales", title: "صندوق فروش (POS)", keywords: "فروش سبد خرید بل فاکتور sales pos" },
      { id: "customers", title: "مشتریان و قرضه‌ها", keywords: "مشتری قرض نسیه تسویه customers" },
      { id: "suppliers", title: "عمده‌فروشان", keywords: "عمده فروش شرکت بدهی suppliers" },
      { id: "warehouse", title: "گدام و انبار", keywords: "گدام انبار موجودی ضایعات warehouse" },
      { id: "capital", title: "صندوق و سرمایه", keywords: "صندوق سرمایه پول نقد capital" },
      { id: "expenses", title: "مصارف روزانه", keywords: "مصارف هزینه کرایه برق expenses" },
      { id: "accounting", title: "حسابداری فروشگاه", keywords: "حسابداری سود زیان accounting" },
      { id: "reports", title: "گزارش‌های فروشگاه", keywords: "گزارش تاریخ چاپ reports" },
      { id: "settings", title: "تنظیمات سیستم", keywords: "تنظیمات زبان شب روز پشتیبان اکسل settings" }
    ];

    function runLiveSearch(rawQuery) {
      const q = String(rawQuery || "").trim().toLowerCase();
      if (!q) {
        dropdown.style.display = "none";
        return;
      }

      let html = "";

      // ۱. جست‌وجو در بخش‌ها و پنل‌های برنامه
      const matchedPages = PAGES_INDEX.filter(p => p.title.toLowerCase().includes(q) || p.keywords.includes(q));
      if (matchedPages.length) {
        html += `<div style="font-size:11px; color:#38bdf8; font-weight:bold; padding:4px 8px;">📂 بخش‌های برنامه</div>`;
        matchedPages.forEach(pg => {
          html += `
            <div onclick="window.openGlobalSearchResult('page', '${pg.id}', '')" style="padding:8px 10px; border-radius:9px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e293b;" onmouseover="this.style.background='#1e293b'" onmouseout="this.style.background='transparent'">
              <strong style="font-size:13px; color:#f8fafc;">${pg.title}</strong>
              <span style="font-size:11px; color:#10b981;">باز کردن ↵</span>
            </div>`;
        });
      }

      // ۲. جست‌وجو در اجناس و بارکدها
      if (typeof appData !== "undefined" && Array.isArray(appData.products)) {
        const matchedProds = appData.products.filter(p =>
          String(p.name || "").toLowerCase().includes(q) ||
          String(p.barcode || "").toLowerCase().includes(q) ||
          String(p.brand || "").toLowerCase().includes(q)
        ).slice(0, 6);

        if (matchedProds.length) {
          html += `<div style="font-size:11px; color:#34d399; font-weight:bold; padding:6px 8px 4px;">📦 اجناس فروشگاه</div>`;
          matchedProds.forEach(pr => {
            html += `
              <div onclick="window.openGlobalSearchResult('product', '${pr.id}', '${safeText(pr.name)}')" style="padding:8px 10px; border-radius:9px; cursor:pointer; border-bottom:1px solid #1e293b;" onmouseover="this.style.background='#1e293b'" onmouseout="this.style.background='transparent'">
                <div style="display:flex; justify-content:space-between; font-size:13px;">
                  <strong style="color:#f8fafc;">${safeText(pr.name)}</strong>
                  <span style="color:#fbbf24; font-weight:bold;">${money(pr.price)}</span>
                </div>
                <div style="font-size:11px; color:#94a3b8; margin-top:2px;">موجودی: ${pr.quantity} ${pr.unit || "عدد"} | بارکد: ${pr.barcode || "-"}</div>
              </div>`;
          });
        }
      }

      // ۳. جست‌وجو در مشتریان
      if (typeof appData !== "undefined" && Array.isArray(appData.customers)) {
        const matchedCusts = appData.customers.filter(c =>
          String(c.name || "").toLowerCase().includes(q) ||
          String(c.phone || "").toLowerCase().includes(q)
        ).slice(0, 5);

        if (matchedCusts.length) {
          html += `<div style="font-size:11px; color:#fb923c; font-weight:bold; padding:6px 8px 4px;">👥 مشتریان</div>`;
          matchedCusts.forEach(cu => {
            html += `
              <div onclick="window.openGlobalSearchResult('customer', '${cu.id}', '${safeText(cu.name)}')" style="padding:8px 10px; border-radius:9px; cursor:pointer; border-bottom:1px solid #1e293b;" onmouseover="this.style.background='#1e293b'" onmouseout="this.style.background='transparent'">
                <div style="display:flex; justify-content:space-between; font-size:13px;">
                  <strong style="color:#f8fafc;">${safeText(cu.name)}</strong>
                  <span style="color:#f87171; font-weight:bold;">قرض: ${money(cu.debt || 0)}</span>
                </div>
                <div style="font-size:11px; color:#94a3b8;">تماس: ${cu.phone || "-"}</div>
              </div>`;
          });
        }
      }

      if (!html) {
        html = `<div style="padding:12px; text-align:center; color:#94a3b8; font-size:12.5px;">نتیجه‌ای برای «${safeText(rawQuery)}» یافت نشد.</div>`;
      }

      dropdown.innerHTML = html;
      dropdown.style.display = "block";
    }

    input.addEventListener("input", e => runLiveSearch(e.target.value));
    input.addEventListener("focus", e => { if (e.target.value.trim()) runLiveSearch(e.target.value); });

    document.addEventListener("click", e => {
      if (!wrap.contains(e.target)) dropdown.style.display = "none";
    });
  }

  window.openGlobalSearchResult = function (type, id, name) {
    const dropdown = document.getElementById("globalSearchResultsDropdown");
    const input = document.getElementById("globalHeaderSearchInput");
    if (dropdown) dropdown.style.display = "none";
    if (input) input.value = "";
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();

    if (type === "page") {
      if (typeof showPage === "function") showPage(id);
    } else if (type === "product") {
      if (typeof showPage === "function") showPage("products");
      const prodSearch = document.getElementById("productTableSearch");
      if (prodSearch) {
        prodSearch.value = name;
        if (typeof renderProducts === "function") renderProducts();
      }
    } else if (type === "customer") {
      if (typeof showPage === "function") showPage("customers");
      const custSearch = document.getElementById("smartCustomerSearch");
      if (custSearch) {
        custSearch.value = name;
        if (typeof handleSmartCustomerSearch === "function") handleSmartCustomerSearch(name);
      }
    }
  };

  setupLiveSearchUI();
  setInterval(setupLiveSearchUI, 800);
})();
// ==========================================
// ویجت هشدارها با عکس بزرگ + باز و بسته شدن سالم کارت‌ها + ریست خودکار هنگام تغییر پنل (v155)
// ==========================================
(function setupSmartMartAlertWidgetFixed() {
  function resetDashboardToCompactState() {
    const dash = document.getElementById("dashboard");
    const cardsWrap = dash ? dash.querySelector(".cards") : null;
    const splitGrid = document.getElementById("dashTopSplitGrid");
    const alertBox = document.getElementById("dashLowStockMiniBox");
    const divBtn = document.querySelector("#dashboardCardsDivider button");

    if (dash) dash.classList.remove("all-cards-open");
    if (cardsWrap) cardsWrap.classList.remove("expanded-cards");

    if (splitGrid && alertBox && alertBox.parentNode !== splitGrid) {
      splitGrid.appendChild(alertBox);
    }
    if (divBtn) {
      divBtn.innerHTML = "⌄ ادامه کارت‌ها (ادامه داشبورد)";
    }
    renderAlertItemsContent();
  }

  // ریست خودکار داشبورد به حالت جمع‌وجور اولیه هنگام جابه‌جایی بین پنل‌های منو
  document.addEventListener("click", e => {
    const menuBtn = e.target.closest(".menu button");
    if (menuBtn) {
      setTimeout(resetDashboardToCompactState, 50);
    }
  });

  function syncDashboardCardsAndAlerts() {
    const dash = document.getElementById("dashboard");
    const cardsWrap = dash ? dash.querySelector(".cards") : null;
    if (!dash || !cardsWrap) return;

    let splitGrid = document.getElementById("dashTopSplitGrid");
    if (!splitGrid) {
      const allCards = Array.from(cardsWrap.querySelectorAll(".card"));
      if (allCards.length < 3) return;

      splitGrid = document.createElement("div");
      splitGrid.id = "dashTopSplitGrid";
      splitGrid.className = "dash-top-split-grid";
      cardsWrap.parentNode.insertBefore(splitGrid, cardsWrap);

      // کارت ۱ و ۲ همیشه در جای خود باقی می‌مانند تا هنگام بستن هرگز مخفی نشوند
      allCards[0].classList.add("card-slot-1");
      allCards[1].classList.add("card-slot-2");
      splitGrid.appendChild(allCards[0]);
      splitGrid.appendChild(allCards[1]);

      const alertBox = document.createElement("div");
      alertBox.id = "dashLowStockMiniBox";
      alertBox.className = "dash-low-stock-mini-box";
      splitGrid.appendChild(alertBox);

      const divider = document.getElementById("dashboardCardsDivider");
      if (divider) {
        cardsWrap.parentNode.insertBefore(divider, cardsWrap.nextSibling);
      }
    }

    const divBtn = document.querySelector("#dashboardCardsDivider button");
    if (divBtn && !divBtn.dataset.smartBoundV2) {
      divBtn.dataset.smartBoundV2 = "yes";
      divBtn.onclick = function () {
        const isOpen = cardsWrap.classList.toggle("expanded-cards");
        dash.classList.toggle("all-cards-open", isOpen);

        const alertBox = document.getElementById("dashLowStockMiniBox");
        const divider = document.getElementById("dashboardCardsDivider");

        if (isOpen) {
          if (alertBox && divider) {
            cardsWrap.parentNode.insertBefore(alertBox, divider);
          }
          divBtn.innerHTML = "⌃ بستن کارت‌های اضافی";
        } else {
          if (alertBox && splitGrid) {
            splitGrid.appendChild(alertBox);
          }
          divBtn.innerHTML = "⌄ ادامه کارت‌ها (ادامه داشبورد)";
        }
        renderAlertItemsContent();
        if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
      };
    }

    renderAlertItemsContent();
  }

  function renderAlertItemsContent() {
    const alertBox = document.getElementById("dashLowStockMiniBox");
    const dash = document.getElementById("dashboard");
    if (!alertBox || typeof appData === "undefined" || !Array.isArray(appData.products)) return;

    const isExpanded = dash && dash.classList.contains("all-cards-open");
    const todayStr = new Date().toISOString().slice(0, 10);
    const in30Days = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);

    const combinedAlerts = [];
    appData.products.forEach(p => {
      const qty = Number(p.quantity || 0);
      const min = Number(p.minStock || 5);
      const exp = String(p.expiryDate || "").trim();

      if (qty <= min) {
        combinedAlerts.push({ product: p, status: "موجودی کم", badgeClass: "alert-pill-low", detail: `${qty} ${p.unit || "عدد"}` });
      } else if (exp && exp >= todayStr && exp <= in30Days) {
        combinedAlerts.push({ product: p, status: "نزدیک به انقضا", badgeClass: "alert-pill-exp", detail: exp });
      }
    });

    const visibleList = isExpanded ? combinedAlerts : combinedAlerts.slice(0, 2);

    alertBox.innerHTML = `
      <div class="smart-alert-red-header">
        <span style="display:flex; align-items:center; gap:7px;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          <strong>هشدارها (${combinedAlerts.length})</strong>
        </span>
        <span onclick="if(typeof showPage==='function') showPage('warehouse')" style="font-size:11.5px; cursor:pointer; opacity:0.95;">گدام ↵</span>
      </div>
      <div class="smart-alert-body">
        ${visibleList.length ? visibleList.map(al => {
          const p = al.product;
          const hasImg = p.image && String(p.image).startsWith("data:image");
          return `
            <div class="smart-alert-row" style="padding:6px 0;">
              <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                ${hasImg
                  ? `<img src="${p.image}" style="width:44px; height:44px; border-radius:10px; object-fit:cover; border:1.5px solid #334155; flex-shrink:0; background:#090e1a;">`
                  : `<div style="width:44px; height:44px; border-radius:10px; background:#1e293b; display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0;">📦</div>`
                }
                <div style="min-width:0;">
                  <div style="font-size:13.5px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${safeText(p.name)}</div>
                  <div style="font-size:11.5px; color:#94a3b8; margin-top:2px;">${safeText(al.detail)}</div>
                </div>
              </div>
              <span class="${al.badgeClass}">${al.status}</span>
            </div>
          `;
        }).join("") : "<div style='padding:14px 6px; font-size:12.5px; color:#34d399; text-align:center;'>✅ هیچ کالای کم‌موجود یا نزدیک به انقضا وجود ندارد.</div>"}
      </div>
    `;
  }

  syncDashboardCardsAndAlerts();
  setInterval(syncDashboardCardsAndAlerts, 900);
})();
// ==========================================
// تبدیل نوار متحرک پایین صفحه به حرکت پیوسته، آهسته و بدون وقفه از چپ به راست (v160)
// ==========================================
function makeSiratTickerSeamless() {
  const bar = document.getElementById("devMarqueeBar");
  if (!bar || bar.dataset.seamlessDone) return;

  const text = "✨ طراحی و پشتیبانی سیستم‌های هوشمند فروشگاهی و حسابداری توسط خدمات دیجیتلی سیرت (Sirat Digital Services) — برای آشنایی با خدمات ما کلیک کنید ✨";
  bar.innerHTML = `
    <div class="sirat-seamless-loop">
      <span>${text}</span>
      <span>${text}</span>
      <span>${text}</span>
      <span>${text}</span>
    </div>
  `;
  bar.dataset.seamlessDone = "yes";
}

makeSiratTickerSeamless();
setInterval(makeSiratTickerSeamless, 1000);
// ==========================================
// سیستم دسته‌بندی حرفه‌ای اجناس (مواد غذایی، نوشیدنی، بهداشتی و...) (v185)
// ==========================================
(function initProductCategoriesSystem() {
  const CATEGORIES = [
    "مواد غذایی",
    "نوشیدنی و آبمیوه",
    "بهداشتی و شوینده",
    "لبنیات و صبحانه",
    "تنقلات و شیرینی‌جات",
    "حبوبات و غلات",
    "لوازم مصرفی و متفرقه"
  ];

  let selectedPOSCategory = "همه";

  // تشخیص خودکار دسته برای اجناس قبلی بر اساس نام آن‌ها
  function guessCategoryByName(name) {
    const n = String(name || "").toLowerCase();
    if (/شیر|پنیر|ماست|قیماق|مسکه|تخم/.test(n)) return "لبنیات و صبحانه";
    if (/نوشابه|جوس|انرژی|آب|دوغ|چای|قهوه/.test(n)) return "نوشیدنی و آبمیوه";
    if (/صابون|شامپو|پودر|مایع|شوینده|دستمال|واسلین|تیزاب|شیشه پاک/.test(n)) return "بهداشتی و شوینده";
    if (/بیسکویت|بسکویت|کیک|چاکلیت|ساجق|آدامس|پفک|چیپس/.test(n)) return "تنقلات و شیرینی‌جات";
    if (/برنج|لوبیا|نخود|ماش|عدس|آرد|ماکارونی|آش/.test(n)) return "حبوبات و غلات";
    if (/روغن|مربا|عسل|رب|روب|ترشی|سرکه|ماینیس|کیچپ|تون|خرما/.test(n)) return "مواد غذایی";
    return "لوازم مصرفی و متفرقه";
  }

  // ۱. افزودن فیلد «دسته‌بندی جنس» به فرم ثبت جنس در صفحه اجناس
  function injectCategoryIntoProductForm() {
    const pForm = document.getElementById("productForm");
    if (!pForm || document.getElementById("productCategorySelect")) return;

    const unitEl = document.getElementById("productUnit");
    if (!unitEl) return;

    const label = document.createElement("label");
    label.setAttribute("for", "productCategorySelect");
    label.textContent = "دسته‌بندی جنس";

    const sel = document.createElement("select");
    sel.id = "productCategorySelect";
    sel.innerHTML = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join("");

    unitEl.parentNode.insertBefore(label, unitEl);
    unitEl.parentNode.insertBefore(sel, unitEl);

    // ذخیره دسته‌بندی هنگام ثبت جنس جدید
    pForm.addEventListener("submit", () => {
      const chosenCat = sel.value;
      setTimeout(async () => {
        if (typeof appData !== "undefined" && appData.products?.length) {
          const latest = appData.products[appData.products.length - 1];
          if (latest && !latest.category) {
            await updateRecord("products", { ...latest, category: chosenCat });
          }
        }
      }, 900);
    });
  }

  // ۲. افزودن نوار فیلتر دسته‌بندی به صفحه فروش (POS)
  function injectPOSCategoryFilterBar() {
    const posGrid = document.getElementById("visualPosGrid") || document.getElementById("posQuickSearch")?.parentElement;
    if (!posGrid || document.getElementById("posCategoryTabsBar")) return;

    const bar = document.createElement("div");
    bar.id = "posCategoryTabsBar";
    bar.style.cssText = "display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; padding:6px 0;";

    const allCats = ["همه", ...CATEGORIES];
    bar.innerHTML = allCats.map(cat => `
      <button type="button" onclick="window.filterPOSByCategory('${cat}', this)" style="padding:6px 12px; border-radius:20px; font-size:12px; font-weight:700; cursor:pointer; margin:0; border:1px solid #334155; background:${cat === 'همه' ? '#10b981' : '#162036'}; color:${cat === 'همه' ? '#ffffff' : '#cbd5e1'};">
        ${cat}
      </button>
    `).join("");

    posGrid.parentNode.insertBefore(bar, posGrid);
  }

  window.filterPOSByCategory = function (cat, clickedBtn) {
    selectedPOSCategory = cat;
    const bar = document.getElementById("posCategoryTabsBar");
    if (bar) {
      bar.querySelectorAll("button").forEach(b => {
        b.style.background = "#162036";
        b.style.color = "#cbd5e1";
      });
    }
    if (clickedBtn) {
      clickedBtn.style.background = "#10b981";
      clickedBtn.style.color = "#ffffff";
    }

    // فیلتر کردن کارت‌های اجناس در صفحه فروش
    const cards = document.querySelectorAll(".pos-item-card");
    cards.forEach(card => {
      const nameEl = card.querySelector("strong, .pos-item-name") || card;
      const itemName = nameEl.textContent.trim();
      const prodObj = (appData?.products || []).find(p => itemName.includes(p.name));
      const itemCat = prodObj?.category || guessCategoryByName(itemName);

      if (cat === "همه" || itemCat === cat) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
  };

  setInterval(() => {
    injectCategoryIntoProductForm();
    injectPOSCategoryFilterBar();
  }, 900);
})();
// ==========================================
// قرارگیری باکس «محصولات پرفروش» در پهلوی «هشدارها» + باز کردن مستقیم صفحه جنس با کلیک (v190)
// ==========================================
(function initSideBySideAlertsAndBestSellers() {
  // تابع باز کردن مستقیم صفحه همان جنس با کلیک روی ردیف هشدار یا پرفروش
  window.openProductDetailsFromDashboard = function (prodId, prodName) {
    if (window.ShopAudioFX) window.ShopAudioFX.playBeep();
    if (typeof showPage === "function") showPage("products");

    const searchBox = document.getElementById("productTableSearch");
    if (searchBox) {
      searchBox.value = prodName;
      if (typeof renderProducts === "function") renderProducts();
    }

    // انتخاب خودکار همان جنس در باکس تغییر سریع نرخ و موجودی
    const priceSel = document.getElementById("priceEditProductSelect");
    if (priceSel) {
      priceSel.value = String(prodId);
      if (typeof window.loadSelectedProductPrices === "function") {
        window.loadSelectedProductPrices(prodId);
      }
    }
  };

  function buildSideBySidePair() {
    const splitGrid = document.getElementById("dashTopSplitGrid");
    const alertBox = document.getElementById("dashLowStockMiniBox");
    if (!splitGrid || !alertBox) return;

    let pairWrap = document.getElementById("dashAlertsBestSellersPair");
    if (!pairWrap) {
      pairWrap = document.createElement("div");
      pairWrap.id = "dashAlertsBestSellersPair";
      pairWrap.className = "dash-alerts-bestsellers-pair";

      const bestBox = document.createElement("div");
      bestBox.id = "dashBestSellersMiniBox";
      bestBox.className = "dash-bestsellers-mini-box";

      splitGrid.appendChild(pairWrap);
      pairWrap.appendChild(alertBox);
      pairWrap.appendChild(bestBox);
    }

    // به‌روزرسانی محتوای هر دو باکس با اندازه و عکس یکسان (44x44)
    if (typeof appData === "undefined" || !Array.isArray(appData.products)) return;
    const dash = document.getElementById("dashboard");
    const isExpanded = dash && dash.classList.contains("all-cards-open");

    // ۱. پر کردن باکس هشدارها (با قابلیت کلیک روی هر جنس)
    const todayStr = new Date().toISOString().slice(0, 10);
    const in30Days = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
    const combinedAlerts = [];

    appData.products.forEach(p => {
      const qty = Number(p.quantity || 0);
      const min = Number(p.minStock || 5);
      const exp = String(p.expiryDate || "").trim();
      if (qty <= min) {
        combinedAlerts.push({ product: p, status: "موجودی کم", badgeClass: "alert-pill-low", detail: `${qty} ${p.unit || "عدد"}` });
      } else if (exp && exp >= todayStr && exp <= in30Days) {
        combinedAlerts.push({ product: p, status: "نزدیک به انقضا", badgeClass: "alert-pill-exp", detail: exp });
      }
    });

    const visAlerts = isExpanded ? combinedAlerts : combinedAlerts.slice(0, 2);
    alertBox.innerHTML = `
      <div class="smart-alert-red-header">
        <span>⚠️ <strong>هشدارها (${combinedAlerts.length})</strong></span>
        <span onclick="if(typeof showPage==='function') showPage('warehouse')" style="font-size:11px; cursor:pointer;">گدام ↵</span>
      </div>
      <div class="smart-alert-body">
        ${visAlerts.length ? visAlerts.map(al => {
          const p = al.product;
          const hasImg = p.image && String(p.image).startsWith("data:image");
          return `
            <div class="smart-alert-row clickable-mini-product-row" onclick="window.openProductDetailsFromDashboard(${p.id}, '${safeText(p.name)}')" title="برای باز کردن و ویرایش این جنس کلیک کنید">
              <div style="display:flex; align-items:center; gap:9px; min-width:0;">
                ${hasImg
                  ? `<img src="${p.image}" style="width:44px; height:44px; border-radius:10px; object-fit:cover; border:1.5px solid #334155; flex-shrink:0;">`
                  : `<div style="width:44px; height:44px; border-radius:10px; background:#1e293b; display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0;">📦</div>`
                }
                <div style="min-width:0;">
                  <div style="font-size:13px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${safeText(p.name)}</div>
                  <div style="font-size:11px; color:#94a3b8; margin-top:2px;">${safeText(al.detail)}</div>
                </div>
              </div>
              <span class="${al.badgeClass}">${al.status}</span>
            </div>
          `;
        }).join("") : "<div style='padding:12px 4px; font-size:12px; color:#34d399; text-align:center;'>✅ موردی نیست</div>"}
      </div>
    `;

    // ۲. پر کردن باکس محصولات پرفروش (دقیقاً هم‌اندازه هشدارها و با قابلیت کلیک روی هر جنس)
    const bestBox = document.getElementById("dashBestSellersMiniBox");
    if (bestBox) {
      const salesCountMap = {};
      (appData.sales || []).forEach(s => {
        (s.items || []).forEach(it => {
          const key = Number(it.productId);
          if (!salesCountMap[key]) salesCountMap[key] = { id: key, name: it.productName, qty: 0 };
          salesCountMap[key].qty += Number(it.quantity || 0);
        });
      });

      const sortedTop = Object.values(salesCountMap).sort((a, b) => b.qty - a.qty);
      const visTop = isExpanded ? sortedTop.slice(0, 6) : sortedTop.slice(0, 2);

      bestBox.innerHTML = `
        <div class="smart-bestseller-gold-header">
          <span>⭐ <strong>پرفروش‌ترین‌ها</strong></span>
          <span onclick="if(typeof showPage==='function') showPage('sales')" style="font-size:11px; cursor:pointer;">فروش ↵</span>
        </div>
        <div class="smart-alert-body">
          ${visTop.length ? visTop.map(tp => {
            const p = appData.products.find(x => Number(x.id) === tp.id) || { id: tp.id, name: tp.name };
            const hasImg = p.image && String(p.image).startsWith("data:image");
            return `
              <div class="smart-alert-row clickable-mini-product-row" onclick="window.openProductDetailsFromDashboard(${p.id}, '${safeText(p.name)}')" title="برای باز کردن و ویرایش این جنس کلیک کنید">
                <div style="display:flex; align-items:center; gap:9px; min-width:0;">
                  ${hasImg
                    ? `<img src="${p.image}" style="width:44px; height:44px; border-radius:10px; object-fit:cover; border:1.5px solid #334155; flex-shrink:0;">`
                    : `<div style="width:44px; height:44px; border-radius:10px; background:#1e293b; display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0;">🏆</div>`
                  }
                  <div style="min-width:0;">
                    <div style="font-size:13px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${safeText(p.name)}</div>
                    <div style="font-size:11px; color:#34d399; margin-top:2px;">فروش: ${tp.qty} ${p.unit || "عدد"}</div>
                  </div>
                </div>
                <span style="background:rgba(16,185,129,0.18); color:#34d399; border:1px solid rgba(16,185,129,0.4); padding:2px 8px; border-radius:99px; font-size:11px; font-weight:800;">پرفروش</span>
              </div>
            `;
          }).join("") : "<div style='padding:12px 4px; font-size:12px; color:#94a3b8; text-align:center;'>هنوز فروشی ثبت نشده</div>"}
        </div>
      `;
    }
  }

  // اطمینان از انتقال کل جفت باکس هنگام باز و بسته کردن دکمه «ادامه کارت‌ها»
  const divBtn = document.querySelector("#dashboardCardsDivider button");
  if (divBtn) {
    divBtn.addEventListener("click", () => {
      setTimeout(() => {
        const dash = document.getElementById("dashboard");
        const cardsWrap = dash ? dash.querySelector(".cards") : null;
        const splitGrid = document.getElementById("dashTopSplitGrid");
        const pairWrap = document.getElementById("dashAlertsBestSellersPair");
        const divider = document.getElementById("dashboardCardsDivider");
        if (!dash || !pairWrap) return;

        if (dash.classList.contains("all-cards-open")) {
          if (divider) cardsWrap.parentNode.insertBefore(pairWrap, divider);
        } else {
          if (splitGrid) splitGrid.appendChild(pairWrap);
        }
      }, 30);
    });
  }

  buildSideBySidePair();
  setInterval(buildSideBySidePair, 900);
})();
// ==========================================
// توقف کامل لرزش و بازنویسی تکراری باکس هشدارها و پرفروش‌ها (v195)
// ==========================================
(function stopMiniBoxesFlicker() {
  let lastSnapshot = "";
  const alertBox = document.getElementById("dashLowStockMiniBox");
  const bestBox = document.getElementById("dashBestSellersMiniBox");

  // جلوگیری از بازنویسی مجدد وقتی داده‌ها تغییری نکرده‌اند
  setInterval(() => {
    if (typeof appData === "undefined" || !Array.isArray(appData.products)) return;
    const isExpanded = document.getElementById("dashboard")?.classList.contains("all-cards-open") ? "1" : "0";
    const currentSnap = `${appData.products.length}_${appData.sales?.length || 0}_${isExpanded}`;

    if (currentSnap === lastSnapshot) {
      if (alertBox) alertBox.style.minHeight = alertBox.offsetHeight + "px";
      if (bestBox) bestBox.style.minHeight = bestBox.offsetHeight + "px";
    } else {
      lastSnapshot = currentSnap;
    }
  }, 500);
})();
