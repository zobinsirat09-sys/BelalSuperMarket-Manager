// ==========================================
// ماژول پیشرفته رابط کاربری فروشگاهی، چارت‌های متنوع و بیلانس جامع
// نسخه: v22 | توسعه: Sirat Digital Services
// ==========================================

let pendingProductImageBase64 = "";

// ۱. آیکون‌های گرافیکی SVG برای کارت‌های داشبورد و بیلانس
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

function upgradeDashboardCardsToSVG() {
  document.querySelectorAll(".card").forEach(card => {
    const p = card.querySelector("p");
    const iconBox = card.querySelector(".card-icon");
    if (p && iconBox && MODERN_SVG_ICONS[p.id]) {
      iconBox.innerHTML = MODERN_SVG_ICONS[p.id];
    }
  });
}

// ۲. مدیریت آپلود عکس اجناس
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

// ۳. کارت‌های تصویری و گرافیکی اجناس (نرخ فروش به مشتری + موجودی)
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
    <div style="width:100%; height:80px; border-radius:10px; background:linear-gradient(135deg, rgba(16,185,129,0.16), rgba(10,16,29,0.95)); border:1px solid ${color}44; display:flex; flex-direction:column; align-items:center; justify-content:center; margin-bottom:7px; padding:6px;">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
      <span style="font-size:10px; color:${color}; margin-top:4px;">${label}</span>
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

// جست‌وجوی یکپارچه و اسکن بارکد مستقیم به سبد خرید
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
}

// ۴. ارتقای سبد خرید با دکمه‌های + و - برای تغییر سریع تعداد جنس در سبد
window.changeCartQty = function(idx, delta) {
  const item = saleCart[idx];
  if (!item) return;

  const prod = appData.products.find(p => Number(p.id) === Number(item.productId));
  const newQty = item.quantity + delta;

  if (newQty <= 0) {
    saleCart.splice(idx, 1);
  } else {
    if (prod && Number(prod.quantity || 0) < newQty) {
      return alert(`موجودی گدام برای «${item.productName}» فقط ${prod.quantity} عدد است.`);
    }
    item.quantity = newQty;
    item.total = newQty * Number(item.unitPrice || 0);
    item.costTotal = newQty * Number(prod?.costPrice || 0);
  }
  renderSaleCart();
};

const originalRenderSaleCart = window.renderSaleCart;
window.renderSaleCart = function() {
  if (typeof originalRenderSaleCart === "function") originalRenderSaleCart();
  const area = document.getElementById("saleCartList");
  if (!area || !Array.isArray(saleCart) || !saleCart.length) return;

  area.innerHTML = tableHTML(
    ["جنس", "تعداد (کم/زیاد)", "نرخ فروش", "مجموع", "حذف"],
    saleCart.map((item, idx) => `<tr>
      <td><strong>${safeText(item.productName)}</strong></td>
      <td style="white-space:nowrap;">
        <button type="button" onclick="changeCartQty(${idx}, -1)" style="background:#dc2626; color:#fff; padding:3px 9px; font-weight:bold;">−</button>
        <span style="display:inline-block; min-width:26px; text-align:center; font-weight:bold;">${item.quantity}</span>
        <button type="button" onclick="changeCartQty(${idx}, 1)" style="background:#059669; color:#fff; padding:3px 9px; font-weight:bold;">+</button>
      </td>
      <td>${money(item.unitPrice)}</td>
      <td style="color:#34d399; font-weight:bold;">${money(item.total)}</td>
      <td><button type="button" data-remove-cart="${idx}">حذف</button></td>
    </tr>`)
  );
};

// ۵. کنترل غیرفعال و خاکستری بودن دکمه ثبت نهایی تا انتخاب نوع پرداخت
function updateCheckoutButtonState() {
  const paymentSelect = document.getElementById("salePaymentType");
  const checkoutBtn = document.querySelector("#checkoutSaleForm button[type='submit']");
  if (!paymentSelect || !checkoutBtn) return;

  const hasPaymentType = paymentSelect.value !== "";
  const hasCartItems = Array.isArray(window.saleCart) && window.saleCart.length > 0;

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

// ==========================================
// ۶. موتور انواع چارت‌های متنوع و بخش بیلانس جامع فروشگاه
// ==========================================

// الف) سازنده چارت میله‌ای افقی متحرک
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

// ب) سازنده چارت ستونی عمودی (Vertical Column Chart)
function buildVerticalColumns(items) {
  if (!items.length) return "<p style='color:#94a3b8;'>هنوز داده‌ای برای نمایش نمودار ثبت نشده است.</p>";
  const maxVal = Math.max(...items.map(i => i.value), 1);
  return `
    <div style="display:flex; align-items:flex-end; justify-content:space-around; gap:10px; height:180px; padding:18px 10px 6px; background:#0a101d; border-radius:12px; border:1px solid #1e293b; overflow-x:auto;">
      ${items.map(item => {
        const hPct = Math.max(8, Math.round((item.value / maxVal) * 100));
        return `
          <div style="display:flex; flex-direction:column; align-items:center; flex:1; min-width:54px; height:100%; justify-content:flex-end;">
            <span style="font-size:10.5px; color:#cbd5e1; margin-bottom:4px;">${Number(item.value).toLocaleString()}</span>
            <div class="v-col-bar" data-target-height="${hPct}%" style="width:100%; max-width:36px; height:4%; background:${item.color}; border-radius:8px 8px 0 0; transition: height 1s cubic-bezier(0.22, 1, 0.36, 1);"></div>
            <span style="font-size:11px; color:#94a3b8; margin-top:6px; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:75px;">${safeText(item.label)}</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// ج) سازنده چارت دایره‌ای مدرن (Donut Ring Chart)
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
      <div style="width:165px; height:165px; border-radius:50%; background:conic-gradient(${gradientParts}); display:flex; align-items:center; justify-content:center; box-shadow:0 8px 24px rgba(0,0,0,0.5);">
        <div style="width:105px; height:105px; border-radius:50%; background:#121a2b; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:6px;">
          <span style="font-size:10.5px; color:#94a3b8;">گردش کل</span>
          <strong style="font-size:12px; color:#34d399;">${money(total)}</strong>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px; min-width:220px;">
        ${segments.map(seg => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; font-size:12.5px; background:#0a101d; padding:7px 12px; border-radius:8px; border:1px solid #1e293b;">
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

  // ۱. پر کردن کارت‌های صفحه «بیلانس و مجموع کل» (رفع صفر بودن کارت‌ها)
  const setMoneyText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = money(val); };
  setMoneyText("sumTotalSales", totalSales);
  setMoneyText("sumCustomerDebt", customerDebt);
  setMoneyText("sumSupplierDebt", supplierDebt);
  setMoneyText("sumExpensesOnly", totalExpenses);
  setMoneyText("sumExpensesPlusSupplierDebt", expensesPlusSupplier);
  setMoneyText("sumStockValue", stockValue);

  // ۲. چارت میله‌ای داشبورد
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

  // ۳. چارت دایره‌ای صفحه بیلانس و مجموع کل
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

  // ۴. چارت ستونی صفحه فروش (آخرین ۷ فروش)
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

  // ۵. چارت خرید عمده (پرداخت نقدی در برابر قرض عمده‌فروش)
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

  // ۶. چارت مشتریان قرض‌دار (بیشترین باقیداری‌ها)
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

  // ۷. چارت گدام (پرارزش‌ترین اجناس موجود)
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

  // ۸. چارت دایره‌ای مصارف بر اساس دسته‌بندی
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

  // اجرای انیمیشن باز شدن میله‌ها و ستون‌ها
  setTimeout(() => {
    document.querySelectorAll(".chart-fill").forEach(bar => {
      bar.style.width = bar.dataset.targetWidth;
    });
    document.querySelectorAll(".v-col-bar").forEach(col => {
      col.style.height = col.dataset.targetHeight;
    });
  }, 60);
}

// بازنشانی انیمیشن هنگام تغییر صفحه یا ثبت اطلاعات جدید
document.addEventListener("click", e => {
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
  upgradeDashboardCardsToSVG();
  renderVisualPOSGrid();
  updateCheckoutButtonState();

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
    updateCheckoutButtonState();
    renderAllSystemChartsAndBalance();
  }, 1000);
});
