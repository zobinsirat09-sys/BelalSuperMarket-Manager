// ==========================================
// ماژول نمایش تصویری و گرافیکی اجناس (Visual POS) - نسخه کامل و آفلاین
// توسعه: Sirat Digital Services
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
  salesCount: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`
};

function upgradeDashboardCardsToSVG() {
  document.querySelectorAll("#dashboard .card").forEach(card => {
    const p = card.querySelector("p");
    const iconBox = card.querySelector(".card-icon");
    if (p && iconBox && MODERN_SVG_ICONS[p.id]) {
      iconBox.innerHTML = MODERN_SVG_ICONS[p.id];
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

// ساخت کارت گرافیکی زیبا و آفلاین برای هر جنس (بدون نیاز به اینترنت یا عکس قبلی)
function getProductCardGraphic(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${safeText(product.name)}" class="pos-item-img">`;
  }

  const n = String(product.name || "").toLowerCase();
  let label = "کالای فروشگاه";
  let color = "#10b981";

  if (n.includes("روغن")) { label = "روغن و خوراکی"; color = "#f59e0b"; }
  else if (n.includes("برنج") || n.includes("آرد")) { label = "غلات و حبوبات"; color = "#eab308"; }
  else if (n.includes("چای") || n.includes("قهوه")) { label = "چای و دمنوش"; color = "#22c55e"; }
  else if (n.includes("نوشابه") || n.includes("آب") || n.includes("جوس")) { label = "نوشیدنی"; color = "#38bdf8"; }
  else if (n.includes("شیر") || n.includes("ماست") || n.includes("پنیر")) { label = "لبنیات"; color = "#60a5fa"; }
  else if (n.includes("صابون") || n.includes("شامپو") || n.includes("پودر")) { label = "شوینده و بهداشتی"; color = "#a78bfa"; }

  return `
    <div style="width:100%; height:84px; border-radius:10px; background:linear-gradient(135deg, rgba(16,185,129,0.18), rgba(15,23,42,0.9)); border:1px solid ${color}44; display:flex; flex-direction:column; align-items:center; justify-content:center; margin-bottom:7px; padding:6px;">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
      <span style="font-size:10px; color:${color}; margin-top:4px;">${label}</span>
    </div>`;
}

// نمایش فوری کارت‌های تصویری بدون گیر کردن در حالت بارگذاری
function renderVisualPOSGrid() {
  const grid = document.getElementById("visualPosGrid");
  if (!grid) return;

  const products = (typeof appData !== "undefined" && Array.isArray(appData.products)) ? appData.products : [];
  const query = (document.getElementById("visualPosSearch")?.value || "").trim().toLowerCase();

  if (!products.length) {
    grid.innerHTML = "<p style='grid-column:1/-1; color:#94a3b8; text-align:center; padding:12px;'>هنوز جنسی در سیستم ثبت نشده است.</p>";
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
    grid.innerHTML = "<p style='grid-column:1/-1; color:#94a3b8; text-align:center; padding:12px;'>هیچ جنسی با این نام یا بارکد پیدا نشد.</p>";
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
  renderVisualPOSGrid();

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
    upgradeDashboardCardsToSVG();
    renderVisualPOSGrid();
  }, 1000);
});

document.addEventListener("click", e => {
  if (e.target.closest(".menu button")) {
    const menuEl = document.querySelector(".menu");
    const btnEl = document.getElementById("mobileMenuBtn");
    if (menuEl) menuEl.classList.remove("open-mobile");
    if (btnEl) btnEl.textContent = "☰ باز کردن منوی بخش‌های سیستم";
  }
});
// ==========================================
// حل مشکل دوم و سوم: نمایش نرخ فروش به مشتری + کنترل رنگ دکمه‌های فروش
// ==========================================

function updateSalesButtonsAndPriceState() {
  const productSelect = document.getElementById("saleProductId");
  const addBtn = document.querySelector("#addToCartForm button[type='submit']");
  const paymentSelect = document.getElementById("salePaymentType");
  const checkoutBtn = document.querySelector("#checkoutSaleForm button[type='submit']");
  const infoBox = document.getElementById("saleItemInfo");

  // ۱. کنترل دکمه «افزودن به سبد خرید» و نمایش نرخ فروش
  if (productSelect && addBtn) {
    const selectedId = Number(productSelect.value || 0);
    const product = (window.appData?.products || []).find(p => Number(p.id) === selectedId);

    if (!product) {
      addBtn.disabled = true;
      addBtn.style.background = "#334155";
      addBtn.style.color = "#94a3b8";
      addBtn.style.cursor = "not-allowed";
      addBtn.style.opacity = "0.6";
    } else {
      addBtn.disabled = false;
      addBtn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
      addBtn.style.color = "#ffffff";
      addBtn.style.cursor = "pointer";
      addBtn.style.opacity = "1";

      // نمایش صریح نرخ فروش به مشتری (نه قیمت خرید)
      if (infoBox) {
        infoBox.style.display = "block";
        infoBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span>🏷️ نرخ فروش به مشتری: <strong style="color:#34d399; font-size:15px;">${money(product.price)}</strong></span>
            <span>📦 موجودی: <strong>${Number(product.quantity || 0)} ${safeText(product.unit || "عدد")}</strong></span>
          </div>
        `;
      }
    }
  }

  // ۲. کنترل دکمه «ثبت نهایی فروش» بر اساس انتخاب نوع پرداخت و پر بودن سبد
  if (paymentSelect && checkoutBtn) {
    const hasPaymentType = paymentSelect.value !== "";
    const hasCartItems = Array.isArray(window.saleCart) && window.saleCart.length > 0;

    if (!hasPaymentType || !hasCartItems) {
      checkoutBtn.disabled = true;
      checkoutBtn.style.background = "#334155";
      checkoutBtn.style.color = "#94a3b8";
      checkoutBtn.style.cursor = "not-allowed";
      checkoutBtn.style.opacity = "0.6";
    } else {
      checkoutBtn.disabled = false;
      checkoutBtn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
      checkoutBtn.style.color = "#ffffff";
      checkoutBtn.style.cursor = "pointer";
      checkoutBtn.style.opacity = "1";
    }
  }
}

// اجرای مداوم و لحظه‌ای برای به‌روز نگه داشتن وضعیت دکمه‌ها و نرخ فروش
setInterval(updateSalesButtonsAndPriceState, 300);
document.addEventListener("change", updateSalesButtonsAndPriceState);
document.addEventListener("input", updateSalesButtonsAndPriceState);
// ==========================================
// موتور نمودارهای متحرک رنگی و بخش بیلانس جامع فروشگاه
// ==========================================

function renderAnimatedChartsAndSummary() {
  if (typeof appData === "undefined" || !Array.isArray(appData.sales)) return;

  const totalSales = appData.sales.reduce((s, x) => s + Number(x.total || 0), 0);
  const totalCost = appData.sales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const totalExpenses = appData.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  const customerDebt = appData.customers.reduce((s, c) => s + Number(c.debt || 0), 0);
  const supplierDebt = appData.suppliers.reduce((s, x) => s + Number(x.debt || 0), 0);
  const stockValue = appData.products.reduce((s, p) => s + Number(p.quantity || 0) * Number(p.costPrice || 0), 0);
  const expensesPlusSupplier = totalExpenses + supplierDebt;
  const netProfit = totalSales - totalCost - totalExpenses;

  // پر کردن کارت‌های صفحه «بیلانس و مجموع کل»
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = money(val); };
  setVal("sumTotalSales", totalSales);
  setVal("sumCustomerDebt", customerDebt);
  setVal("sumSupplierDebt", supplierDebt);
  setVal("sumExpensesOnly", totalExpenses);
  setVal("sumExpensesPlusSupplierDebt", expensesPlusSupplier);
  setVal("sumStockValue", stockValue);

  // ساخت داده‌های نمودار متحرک
  const chartItems = [
    { label: "مجموع عمومی فروش", value: totalSales, color: "linear-gradient(90deg, #10b981, #34d399)" },
    { label: "ارزش موجودی گدام", value: stockValue, color: "linear-gradient(90deg, #0284c7, #38bdf8)" },
    { label: "باقیداری مشتریان (طلب ما)", value: customerDebt, color: "linear-gradient(90deg, #f59e0b, #fbbf24)" },
    { label: "مجموع مصارف + قرض عمده‌فروشان", value: expensesPlusSupplier, color: "linear-gradient(90deg, #ef4444, #f87171)" },
    { label: "مفاد خالص کل", value: Math.max(0, netProfit), color: "linear-gradient(90deg, #8b5cf6, #a78bfa)" }
  ];

  const maxVal = Math.max(...chartItems.map(i => i.value), 1);

  const buildBarsHTML = () => chartItems.map(item => {
    const pct = Math.min(100, Math.round((item.value / maxVal) * 100));
    return `
      <div class="chart-row">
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

  ["animatedFinanceChart", "summaryPageChart"].forEach(containerId => {
    const box = document.getElementById(containerId);
    if (!box) return;
    // فقط زمانی که بخش فعال است یا هنوز رسم نشده انیمیشن را اجرا کن
    if (!box.dataset.rendered || box.closest(".page")?.classList.contains("active")) {
      box.innerHTML = buildBarsHTML();
      box.dataset.rendered = "yes";
      setTimeout(() => {
        box.querySelectorAll(".chart-fill").forEach(bar => {
          bar.style.width = bar.dataset.targetWidth;
        });
      }, 80);
    }
  });
}

// اجرای انیمیشن چارت هنگام جابه‌جایی بین صفحات
document.addEventListener("click", e => {
  if (e.target.closest(".menu button") || e.target.closest(".card")) {
    setTimeout(() => {
      document.querySelectorAll(".chart-bars").forEach(b => delete b.dataset.rendered);
      renderAnimatedChartsAndSummary();
    }, 120);
  }
});

setInterval(renderAnimatedChartsAndSummary, 2500);
