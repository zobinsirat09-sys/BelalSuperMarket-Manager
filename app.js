// ==========================================
// سوپرمارکیت بلال - سیستم مدیریت جامع
// توسعه: Sirat Digital Services
// ==========================================

const ALLOWED_UIDS = [
  "uhCE2eQzK9NmOKCeNKRrVyq1pla2",
  "5bpUqI6RszXvLi9ZMhaHiDs8XAs1"
];

let appData = {
  products: [],
  customers: [],
  sales: [],
  expenses: [],
  purchases: [],
  suppliers: [],
  inventory: [],
  cashTransactions: []
};

function getEl(id) {
  return document.getElementById(id);
}

const nowISO = () => new Date().toISOString();

function todayISO() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
}

function money(value) {
  return Number(value || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2
  }) + " افغانی";
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  if (getEl(id)) getEl(id).classList.add("active");

  document.querySelectorAll(".menu button").forEach(btn => {
    btn.classList.toggle("active-nav", btn.getAttribute("onclick")?.includes(`'${id}'`));
  });

  if (id === "purchases" && getEl("purchaseDate") && !getEl("purchaseDate").value) {
    getEl("purchaseDate").value = todayISO();
  }
}

function setSystemVisibility(loggedIn) {
  [".header", ".menu", ".container", "footer"].forEach(selector => {
    const el = document.querySelector(selector);
    if (el) el.style.display = loggedIn ? "" : "none";
  });

  if (getEl("loginSection")) {
    getEl("loginSection").style.display = loggedIn ? "none" : "block";
  }
}

function tableHTML(headers, rows) {
  if (!rows.length) return "<p>معلوماتی ثبت نشده است.</p>";

  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>`;
}

function actionButton(label, action, id) {
  return `<button type="button" data-action="${action}" data-id="${id}">${label}</button>`;
}

function numberValue(id) {
  return Number(getEl(id)?.value || 0);
}

// ==========================================
// اسکنر بارکد با کمره گوشی
// ==========================================

let activeHtml5Scanner = null;

async function startCameraScanner(targetInputId) {
  const containerId = "scanner-" + targetInputId;
  const container = getEl(containerId);
  if (!container) return;

  await stopCameraScanner(containerId);

  if (typeof Html5Qrcode === "undefined") {
    return alert("کتابخانه اسکنر بارگذاری نشده است. اینترنت خود را بررسی کرده و صفحه را رفرش کنید.");
  }

  container.innerHTML = `
    <div id="${containerId}-reader" style="width:100%; border-radius:8px; overflow:hidden; border:2px solid #0284c7;"></div>
    <button type="button" onclick="stopCameraScanner('${containerId}')" style="background:#dc2626; width:100%; margin-top:6px;">❌ بستن کمره</button>`;

  try {
    const qr = new Html5Qrcode(`${containerId}-reader`);
    activeHtml5Scanner = qr;

    await qr.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 250, height: 150 } },
      decodedText => {
        const input = getEl(targetInputId);
        if (input) {
          input.value = decodedText;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
        stopCameraScanner(containerId);
      },
      () => {}
    );
  } catch (err) {
    alert("دوربین باز نشد! مطمئن شوید سایت را در Google Chrome باز کرده‌اید و اجازه دسترسی به Camera را داده‌اید.\nجزئیات: " + err);
    await stopCameraScanner(containerId);
  }
}

async function stopCameraScanner(containerId) {
  if (activeHtml5Scanner) {
    try {
      await activeHtml5Scanner.stop();
      activeHtml5Scanner.clear();
    } catch (e) {}
    activeHtml5Scanner = null;
  }
  if (containerId && getEl(containerId)) {
    getEl(containerId).innerHTML = "";
  }
}

// ==========================================
// بارگذاری دیتابیس و داشبورد
// ==========================================

async function refreshApp() {
  if (!window.firebaseAuth?.currentUser ||
      !ALLOWED_UIDS.includes(window.firebaseAuth.currentUser.uid)) return;

  const tables = [
    "products", "customers", "sales", "expenses",
    "purchases", "suppliers", "inventory", "cashTransactions"
  ];

  for (const table of tables) {
    appData[table] = await getAllRecords(table);
  }

  renderAll();
}

function renderAll() {
  renderProducts();
  renderCustomers();
  renderSales();
  renderExpenses();
  renderPurchases();
  renderSuppliers();
  renderWarehouse();
  renderCapital();
  renderDashboard();
  renderAccounting();
  renderReports();
}

function renderDashboard() {
  const today = todayISO();

  const salesToday = appData.sales
    .filter(x => String(x.createdAt || "").slice(0, 10) === today)
    .reduce((s, x) => s + Number(x.total || 0), 0);

  const purchasesToday = appData.purchases
    .filter(x => String(x.createdAt || "").slice(0, 10) === today)
    .reduce((s, x) => s + Number(x.total || 0), 0);

  const expensesToday = appData.expenses
    .filter(x => String(x.createdAt || "").slice(0, 10) === today)
    .reduce((s, x) => s + Number(x.amount || 0), 0);

  const stockValue = appData.products.reduce(
    (s, p) => s + Number(p.quantity || 0) * Number(p.costPrice || 0), 0
  );

  const customerDebt = appData.customers.reduce(
    (s, c) => s + Number(c.debt || 0), 0
  );

  const supplierDebt = appData.suppliers.reduce(
    (s, x) => s + Number(x.debt || 0), 0
  );

  const expensesAll = appData.expenses.reduce(
    (s, x) => s + Number(x.amount || 0), 0
  );

  const profit = appData.sales.reduce(
    (s, x) => s + Number(x.total || 0) - Number(x.costTotal || 0), 0
  ) - expensesAll;

  const todaySalesItems = appData.sales.filter(
    x => String(x.createdAt || "").slice(0, 10) === today
  );
  const todayProfitAmount = todaySalesItems.reduce(
    (s, x) => s + (Number(x.total || 0) - Number(x.costTotal || 0)), 0
  ) - expensesToday;

  const values = {
    productCount: appData.products.length,
    customerCount: appData.customers.length,
    salesCount: appData.sales.length,
    todaySales: money(salesToday),
    todayPurchases: money(purchasesToday),
    todayExpenses: money(expensesToday),
    inventoryValue: money(stockValue),
    customerDebt: money(customerDebt),
    supplierDebt: money(supplierDebt),
    netProfit: money(profit),
    todayProfit: money(todayProfitAmount)
  };

  Object.entries(values).forEach(([id, value]) => {
    if (getEl(id)) getEl(id).textContent = value;
  });

  // هشدار سررسید وعده پرداخت مشتریان
  const dueBox = getEl("duePromisesBox");
  const dueList = getEl("duePromisesList");
  if (dueBox && dueList) {
    const overdueCustomers = appData.customers.filter(c =>
      Number(c.debt || 0) > 0 && c.dueDate && c.dueDate <= today
    );

    if (overdueCustomers.length > 0) {
      dueBox.style.display = "block";
      dueList.innerHTML = tableHTML(
        ["نام مشتری", "شماره تماس", "مبلغ قرض", "تاریخ وعده", "پیگیری فوری"],
        overdueCustomers.map(c => `<tr>
          <td><strong>${safeText(c.name)}</strong></td>
          <td>${safeText(c.phone || "ثبت نشده")}</td>
          <td style="color:#dc2626; font-weight:bold;">${money(c.debt)}</td>
          <td>${safeText(c.dueDate)}</td>
          <td>
            <button type="button" onclick="sendDebtReminderWhatsApp(${c.id})" style="background:#059669; padding:6px 10px; font-size:12px;">📱 پیام واتساپ</button>
            ${c.phone ? `<a href="tel:${safeText(c.phone)}" style="display:inline-block; background:#0284c7; color:#fff; padding:6px 10px; border-radius:6px; text-decoration:none; font-size:12px;">📞 تماس</a>` : ""}
          </td>
        </tr>`)
      );
    } else {
      dueBox.style.display = "none";
    }
  }

  const low = appData.products.filter(p =>
    Number(p.quantity || 0) <= Number(p.minimumStock || 0)
  );

  if (getEl("lowStockList")) {
    getEl("lowStockList").innerHTML = tableHTML(
      ["جنس", "موجودی", "حداقل موجودی"],
      low.map(p => `<tr>
        <td>${safeText(p.name)}</td>
        <td>${Number(p.quantity || 0)} ${safeText(p.unit || "عدد")}</td>
        <td>${Number(p.minimumStock || 0)}</td>
      </tr>`)
    );
  }

  if (getEl("recentSales")) {
    const latest = [...appData.sales].reverse().slice(0, 5);
    getEl("recentSales").innerHTML = tableHTML(
      ["شرح فروش", "مشتری", "نوع", "مجموع", "تاریخ"],
      latest.map(s => {
        const payLabel = s.paymentType === "credit" ? "نسیه" : (s.paymentType === "partial" ? "نیمه" : "نقدی");
        return `<tr>
          <td>${safeText(s.productName)}</td>
          <td>${safeText(s.customerName || "مشتری گذری")}</td>
          <td>${payLabel}</td>
          <td>${money(s.total)}</td>
          <td>${safeText(String(s.createdAt || "").replace("T", " ").slice(0, 16))}</td>
        </tr>`;
      })
    );
  }

  if (getEl("expiringList")) {
    const limit = new Date();
    limit.setDate(limit.getDate() + 30);
    const soon = appData.products.filter(p => p.expiry && new Date(p.expiry) <= limit);
    getEl("expiringList").innerHTML = tableHTML(
      ["جنس", "موجودی", "انقضا"],
      soon.map(p => `<tr><td>${safeText(p.name)}</td><td>${p.quantity}</td><td>${safeText(p.expiry)}</td></tr>`)
    );
  }
}

// ==========================================
// اجناس
// ==========================================

function calcProductStockTotal() {
  const cost = Number(getEl("productCostPrice")?.value || 0);
  const qty = Number(getEl("productQuantity")?.value || 0);
  if (getEl("prevProductStockTotal")) {
    getEl("prevProductStockTotal").textContent = money(cost * qty);
  }
}

function renderProducts() {
  const area = getEl("productsList");
  if (!area) return;

  const q = (getEl("productTableSearch")?.value || "").trim().toLowerCase();
  const list = q
    ? appData.products.filter(p =>
        String(p.name || "").toLowerCase().includes(q) ||
        String(p.barcode || "").toLowerCase().includes(q) ||
        String(p.brand || "").toLowerCase().includes(q)
      )
    : appData.products;

  area.innerHTML = tableHTML(
    ["شماره", "نام جنس", "بارکد", "برند", "واحد",
     "قیمت خرید", "قیمت فروش", "موجودی", "ارزش سرمایه", "حداقل",
     "انقضا", "قفسه", "عملیات"],
    list.map(p => `<tr>
      <td>${p.id}</td>
      <td>${safeText(p.name)}</td>
      <td>${safeText(p.barcode)}</td>
      <td>${safeText(p.brand)}</td>
      <td>${safeText(p.unit || "عدد")}</td>
      <td>${money(p.costPrice)}</td>
      <td>${money(p.price)}</td>
      <td>${Number(p.quantity || 0)}</td>
      <td>${money(Number(p.quantity || 0) * Number(p.costPrice || 0))}</td>
      <td>${Number(p.minimumStock || 0)}</td>
      <td>${safeText(p.expiry || "")}</td>
      <td>${safeText(p.location || "")}</td>
      <td>
        ${actionButton("ویرایش", "edit-product", p.id)}
        ${actionButton("حذف", "delete-product", p.id)}
      </td>
    </tr>`)
  );
}

async function submitProduct(event) {
  event.preventDefault();

  const name = getEl("productName").value.trim();
  const barcode = getEl("productBarcode").value.trim();
  const brand = getEl("productBrand").value.trim();
  const unit = getEl("productUnit").value;
  const costPrice = numberValue("productCostPrice");
  const price = numberValue("productPrice");
  const quantity = numberValue("productQuantity");
  const minimumStock = numberValue("productMinimumStock");
  const expiry = getEl("productExpiry").value;
  const location = getEl("productLocation").value.trim();

  if (!name || costPrice < 0 || price < 0 ||
      !Number.isInteger(quantity) || quantity < 0 ||
      !Number.isInteger(minimumStock) || minimumStock < 0) {
    return alert("معلومات جنس را درست وارد کنید.");
  }

  if (barcode && appData.products.some(p => p.barcode === barcode)) {
    return alert("این بارکد قبلاً ثبت شده است.");
  }

  try {
    const productId = await addRecord("products", {
      name, barcode, brand, unit, costPrice, price, quantity, minimumStock,
      expiry, location, createdAt: nowISO()
    });

    if (quantity > 0) {
      await addInventoryMovement({
        productName: name,
        productId,
        type: "adjustment",
        quantity,
        note: "موجودی ابتدایی جنس",
        createdAt: nowISO()
      });
    }

    event.target.reset();
    calcProductStockTotal();
    await refreshApp();
    alert("جنس با موفقیت ثبت شد و به ارزش سرمایه گدام اضافه گردید.");
  } catch (error) {
    alert("خطا در ثبت جنس: " + error.message);
  }
}

// ==========================================
// مشتریان
// ==========================================

function renderCustomers() {
  const area = getEl("customersList");
  if (!area) return;

  const q = (getEl("customerTableSearch")?.value || "").trim().toLowerCase();
  const list = q
    ? appData.customers.filter(c =>
        String(c.name || "").toLowerCase().includes(q) ||
        String(c.phone || "").toLowerCase().includes(q)
      )
    : appData.customers;

  area.innerHTML = tableHTML(
    ["شماره", "نام مشتری", "تماس / واتساپ", "آدرس", "قرض", "تاریخ وعده", "عملیات"],
    list.map(c => `<tr>
      <td>${c.id}</td>
      <td>${safeText(c.name)}</td>
      <td>${safeText(c.phone)}</td>
      <td>${safeText(c.address || "")}</td>
      <td>${money(c.debt)}</td>
      <td>${safeText(c.dueDate || "-")}</td>
      <td>${actionButton("حذف", "delete-customer", c.id)}</td>
    </tr>`)
  );

  const debtSel = getEl("debtCustomerId");
  if (debtSel) {
    const debtors = appData.customers.filter(c => Number(c.debt || 0) > 0);
    debtSel.innerHTML = '<option value="">انتخاب مشتری قرض‌دار</option>' +
      debtors.map(c => `<option value="${c.id}">${safeText(c.name)} (${money(c.debt)})</option>`).join("");
  }

  const custDataList = getEl("customersDataList");
  if (custDataList) {
    custDataList.innerHTML = appData.customers.map(c => `<option value="${safeText(c.name)}">`).join("");
  }
}

async function submitCustomer(event) {
  event.preventDefault();

  const name = getEl("customerName").value.trim();
  const phone = getEl("customerPhone").value.trim();
  const address = getEl("customerAddress")?.value.trim() || "";
  if (!name) return alert("نام مشتری را وارد کنید.");

  try {
    await addRecord("customers", {
      name, phone, address, debt: 0, dueDate: "", createdAt: nowISO()
    });
    event.target.reset();
    await refreshApp();
    alert("مشتری ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

async function submitPayDebt(event) {
  event.preventDefault();

  const id = Number(getEl("debtCustomerId")?.value || 0);
  const amount = Number(getEl("debtPayAmount")?.value || 0);
  const cust = appData.customers.find(c => Number(c.id) === id);

  if (!cust || amount <= 0 || amount > Number(cust.debt || 0)) {
    return alert("مبلغ یا مشتری نامعتبر است.");
  }

  try {
    const remainingDebt = Number(cust.debt) - amount;
    await updateRecord("customers", {
      ...cust,
      debt: remainingDebt,
      dueDate: remainingDebt <= 0 ? "" : (cust.dueDate || "")
    });

    await addRecord("cashTransactions", {
      description: `دریافت قرض از ${cust.name}`,
      type: "income",
      amount,
      createdAt: nowISO()
    });

    event.target.reset();
    await refreshApp();
    alert("دریافت قرض با موفقیت ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// فروش (ثبت سریع، تخفیف، واتساپ و تاریخ وعده)
// ==========================================

let saleCart = [];

function toggleQuickAddProduct() {
  const box = getEl("quickAddProductFields");
  if (!box) return;
  box.style.display = box.style.display === "none" ? "block" : "none";
}

async function saveQuickProductToCart() {
  const name = getEl("quickProdName")?.value.trim();
  const costPrice = Number(getEl("quickProdCost")?.value || 0);
  const price = Number(getEl("quickProdPrice")?.value || 0);
  const quantity = Number(getEl("quickProdQty")?.value || 1);

  if (!name || price <= 0 || quantity < 1) {
    return alert("لطفاً نام جنس، قیمت فروش و موجودی را درست وارد کنید.");
  }

  try {
    const productId = await addRecord("products", {
      name, barcode: "", brand: "", unit: "عدد",
      costPrice, price, quantity, minimumStock: 5,
      expiry: "", location: "", createdAt: nowISO()
    });

    await addInventoryMovement({
      productName: name, productId, type: "adjustment",
      quantity, note: "ثبت سریع هنگام فروش", createdAt: nowISO()
    });

    saleCart.push({
      productId,
      productName: name,
      quantity: 1,
      unitPrice: price,
      total: price,
      costTotal: costPrice
    });

    getEl("quickProdName").value = "";
    getEl("quickProdCost").value = "";
    getEl("quickProdPrice").value = "";
    getEl("quickProdQty").value = "";
    getEl("quickAddProductFields").style.display = "none";

    await refreshApp();
    alert(`جنس «${name}» ثبت شد و ۱ عدد به سبد خرید اضافه گردید.`);
  } catch (error) {
    alert("خطا در ثبت سریع جنس: " + error.message);
  }
}

function togglePartialPaymentBox() {
  const type = getEl("salePaymentType")?.value || "cash";
  const box = getEl("partialPaymentBox");
  const dueBox = getEl("dueDateBox");
  if (box) box.style.display = type === "partial" ? "block" : "none";
  if (dueBox) dueBox.style.display = (type === "credit" || type === "partial") ? "block" : "none";
  renderSaleCart();
}

function updateSaleItemPreview() {
  const id = Number(getEl("saleProductId")?.value || 0);
  const box = getEl("saleItemInfo");
  const p = appData.products.find(x => Number(x.id) === id);

  if (!box) return;
  if (!p) {
    box.style.display = "none";
    return;
  }

  box.style.display = "block";
  if (getEl("salePreviewPrice")) getEl("salePreviewPrice").textContent = money(p.price);
  if (getEl("salePreviewStock")) getEl("salePreviewStock").textContent = `${Number(p.quantity || 0)} ${p.unit || "عدد"}`;
}

function renderSaleCart() {
  const area = getEl("saleCartList");
  const totalEl = getEl("saleCartTotal");
  if (!area) return;

  const subTotal = saleCart.reduce((s, item) => s + item.total, 0);
  const discount = Math.max(0, Number(getEl("saleDiscount")?.value || 0));
  const finalTotal = Math.max(0, subTotal - discount);

  if (totalEl) {
    totalEl.textContent = discount > 0
      ? `مجموع: ${money(subTotal)} | تخفیف: ${money(discount)} | قابل پرداخت: ${money(finalTotal)}`
      : `مجموع قابل پرداخت: ${money(finalTotal)}`;
  }

  if (getEl("salePaymentType")?.value === "partial") {
    const paidNow = Math.max(0, Number(getEl("salePaidNow")?.value || 0));
    const rem = Math.max(0, finalTotal - paidNow);
    if (getEl("saleRemainingDebtText")) {
      getEl("saleRemainingDebtText").textContent = `مبلغ باقی‌مانده (قرض مشتری): ${money(rem)}`;
    }
  }

  if (!saleCart.length) {
    area.innerHTML = "<p>سبد خرید خالی است.</p>";
    return;
  }

  area.innerHTML = tableHTML(
    ["جنس", "تعداد", "قیمت واحد", "مجموع", "حذف"],
    saleCart.map((item, idx) => `<tr>
      <td>${safeText(item.productName)}</td>
      <td>${item.quantity}</td>
      <td>${money(item.unitPrice)}</td>
      <td>${money(item.total)}</td>
      <td><button type="button" data-remove-cart="${idx}">حذف</button></td>
    </tr>`)
  );
}

function renderSales() {
  const select = getEl("saleProductId");
  if (select) {
    const oldValue = select.value;
    select.innerHTML = `
      <option value="">ابتدا جنس را انتخاب کنید</option>
      ${appData.products.map(p => `
        <option value="${p.id}">
          ${safeText(p.name)} - قیمت: ${money(p.price)} - موجودی: ${Number(p.quantity || 0)}
        </option>
      `).join("")}`;
    if (appData.products.some(p => String(p.id) === oldValue)) select.value = oldValue;
    updateSaleItemPreview();
  }

  renderSaleCart();

  const area = getEl("salesList");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره بل", "شرح اجناس", "مشتری", "نوع پرداخت", "مجموع بل", "نقدی", "قرض", "تاریخ", "عملیات"],
    appData.sales.map(s => {
      const payLabel = s.paymentType === "credit" ? "نسیه" : (s.paymentType === "partial" ? "نیمه" : "نقدی");
      const paidAmt = s.paidAmount !== undefined ? s.paidAmount : (s.paymentType === "credit" ? 0 : s.total);
      const debtAmt = s.debtAmount !== undefined ? s.debtAmount : (s.paymentType === "credit" ? s.total : 0);

      const cleanPhone = String(s.customerPhone || "").replace(/\D/g, "");
      const intlPhone = cleanPhone.startsWith("0") ? ("93" + cleanPhone.slice(1)) : (cleanPhone.length === 9 ? "93" + cleanPhone : cleanPhone);
      const waText = encodeURIComponent(`سوپرمارکیت بلال - بل #${s.id}\nمشتری: ${s.customerName || "مشتری گذری"}\nمجموع: ${s.total} افغانی\nنقدی: ${paidAmt} | قرض: ${debtAmt}`);
      const waHost = "web." + "whatsapp.com";
      const waLink = intlPhone
        ? `<a href="https://${waHost}/send?phone=${intlPhone}&text=${waText}" target="_blank" style="display:inline-block; background:#16a34a; color:#fff; padding:5px 9px; border-radius:5px; text-decoration:none; font-size:12px;">📱 واتساپ</a>`
        : actionButton("📱 واتساپ", "wa-sale", s.id);


      return `<tr>
        <td>${s.id}</td>
        <td>${safeText(s.productName)}</td>
        <td>${safeText(s.customerName || "مشتری گذری")}</td>
        <td>${payLabel}</td>
        <td>${money(s.total)}</td>
        <td>${money(paidAmt)}</td>
        <td>${money(debtAmt)}</td>
        <td>${safeText(String(s.createdAt || "").replace("T", " ").slice(0, 16))}</td>
        <td>
          ${actionButton("🖨️ چاپ بل", "print-sale", s.id)}
          ${waLink}
        </td>
      </tr>`;
    })
  );
}

function handleAddToCart(event) {
  event.preventDefault();

  const productId = Number(getEl("saleProductId").value);
  const quantity = Number(getEl("saleQuantity").value);

  if (!Number.isInteger(productId) || productId < 1) return alert("لطفاً جنس را انتخاب کنید.");
  if (!Number.isInteger(quantity) || quantity < 1) return alert("تعداد باید بیشتر از صفر باشد.");

  const product = appData.products.find(p => Number(p.id) === productId);
  if (!product) return alert("جنس پیدا نشد.");

  const existing = saleCart.find(x => x.productId === productId);
  const totalRequested = quantity + (existing ? existing.quantity : 0);

  if (Number(product.quantity || 0) < totalRequested) {
    return alert(`موجودی کافی نیست. موجودی فعلی: ${Number(product.quantity || 0)}`);
  }

  const unitPrice = Number(product.price || 0);
  const costPrice = Number(product.costPrice || 0);

  if (existing) {
    existing.quantity += quantity;
    existing.total = existing.quantity * unitPrice;
    existing.costTotal = existing.quantity * costPrice;
  } else {
    saleCart.push({
      productId,
      productName: product.name,
      quantity,
      unitPrice,
      total: unitPrice * quantity,
      costTotal: costPrice * quantity
    });
  }

  renderSaleCart();
  if (getEl("saleBarcodeSearch")) getEl("saleBarcodeSearch").value = "";
  if (getEl("saleQuantity")) getEl("saleQuantity").value = "1";
  getEl("saleBarcodeSearch")?.focus();
}

async function handleCheckoutSale(event) {
  event.preventDefault();

  if (!saleCart.length) return alert("سبد خرید خالی است! ابتدا اجناس را به سبد اضافه کنید.");

  const typedCustomerName = getEl("saleCustomerName")?.value.trim() || "";
  const typedCustomerPhone = getEl("saleCustomerPhone")?.value.trim() || "";
  const saleDueDate = getEl("saleDueDate")?.value || "";
  const paymentType = getEl("salePaymentType")?.value || "cash";

  if ((paymentType === "credit" || paymentType === "partial") && !typedCustomerName) {
    return alert("برای فروش نسیه یا نیمه، نام مشتری را تایپ کنید تا قرض به حساب او ثبت شود.");
  }

  const subTotal = saleCart.reduce((s, x) => s + x.total, 0);
  const discount = Math.max(0, Number(getEl("saleDiscount")?.value || 0));
  if (discount > subTotal) return alert("مبلغ تخفیف نمی‌تواند بیشتر از مجموع بل باشد.");

  const grandTotal = subTotal - discount;
  let paidAmount = grandTotal;
  let debtAmount = 0;

  if (paymentType === "credit") {
    paidAmount = 0;
    debtAmount = grandTotal;
  } else if (paymentType === "partial") {
    paidAmount = Math.max(0, Number(getEl("salePaidNow")?.value || 0));
    if (paidAmount >= grandTotal) {
      return alert("در پرداخت نیمه، مبلغ نقدی باید کمتر از کل بل باشد. در غیر این صورت گزینه «نقدی» را انتخاب کنید.");
    }
    debtAmount = grandTotal - paidAmount;
  }

  const grandCost = saleCart.reduce((s, x) => s + x.costTotal, 0);
  const totalQty = saleCart.reduce((s, x) => s + x.quantity, 0);
  const customerName = typedCustomerName || "مشتری گذری";
  const summaryNames = saleCart.map(x => `${x.productName} (${x.quantity})`).join("، ");

  try {
    let customer = appData.customers.find(c =>
      String(c.name || "").trim().toLowerCase() === typedCustomerName.toLowerCase()
    );

    if (!customer && typedCustomerName) {
      const newCustId = await addRecord("customers", {
        name: typedCustomerName, phone: typedCustomerPhone, address: "", debt: 0, dueDate: saleDueDate, createdAt: nowISO()
      });
      customer = { id: newCustId, name: typedCustomerName, phone: typedCustomerPhone, debt: 0, dueDate: saleDueDate };
    } else if (customer) {
      const updatedCust = {
        ...customer,
        phone: typedCustomerPhone || customer.phone || "",
        dueDate: saleDueDate || customer.dueDate || ""
      };
      await updateRecord("customers", updatedCust);
      customer = updatedCust;
    }

    const finalPhone = typedCustomerPhone || customer?.phone || "";

    for (const item of saleCart) {
      const prod = appData.products.find(p => Number(p.id) === item.productId);
      if (prod) {
        await updateRecord("products", {
          ...prod,
          quantity: Math.max(0, Number(prod.quantity || 0) - item.quantity)
        });
      }
      await addInventoryMovement({
        productId: item.productId,
        productName: item.productName,
        type: "sale",
        quantity: item.quantity,
        note: debtAmount > 0 ? `فروش به ${customerName}` : "فروش نقدی",
        createdAt: nowISO()
      });
    }

    const saleId = await addRecord("sales", {
      productName: summaryNames,
      items: saleCart,
      customerId: customer ? customer.id : null,
      customerName,
      customerPhone: finalPhone,
      dueDate: saleDueDate,
      paymentType,
      quantity: totalQty,
      subTotal,
      discount,
      total: grandTotal,
      paidAmount,
      debtAmount,
      costTotal: grandCost,
      createdAt: nowISO()
    });

    if (paidAmount > 0) {
      await addRecord("cashTransactions", {
        description: `دریافت فروش (بل #${saleId}) - ${customerName}`,
        type: "income",
        amount: paidAmount,
        createdAt: nowISO()
      });
    }

    if (debtAmount > 0 && customer) {
      await updateRecord("customers", {
        ...customer,
        debt: Number(customer.debt || 0) + debtAmount
      });
    }

    const receiptData = {
      id: saleId,
      productName: summaryNames,
      items: [...saleCart],
      customerName,
      customerPhone: finalPhone,
      dueDate: saleDueDate,
      paymentType,
      quantity: totalQty,
      subTotal,
      discount,
      total: grandTotal,
      paidAmount,
      debtAmount,
      createdAt: nowISO()
    };

    saleCart = [];
    if (getEl("saleDiscount")) getEl("saleDiscount").value = "0";
    if (getEl("salePaidNow")) getEl("salePaidNow").value = "0";
    if (getEl("partialPaymentBox")) getEl("partialPaymentBox").style.display = "none";
    if (getEl("dueDateBox")) getEl("dueDateBox").style.display = "none";
    event.target.reset();
    await refreshApp();

    if (confirm(`فروش ثبت شد!\nدریافت نقدی: ${money(paidAmount)} | باقی قرض: ${money(debtAmount)}\nآیا بل پرینت شود؟`)) {
      printSaleReceipt(receiptData);
    }

    if (finalPhone) {
      if (confirm("آیا بل به واتساپ مشتری ارسال شود؟")) {
        sendReceiptToWhatsApp(receiptData);
      }
    }

  } catch (error) {
    alert("خطا در ثبت فروش: " + error.message);
  }
}

function sendReceiptToWhatsApp(sale) {
  let rawPhone = String(sale.customerPhone || "").replace(/\D/g, "");
  if (!rawPhone) {
    rawPhone = prompt("شماره واتساپ مشتری ثبت نشده است. لطفاً شماره واتساپ را وارد کنید (مثلاً 0799123456):") || "";
    rawPhone = rawPhone.replace(/\D/g, "");
  }
  if (!rawPhone) return;

  if (rawPhone.startsWith("0")) {
    rawPhone = "93" + rawPhone.slice(1);
  } else if (!rawPhone.startsWith("93") && rawPhone.length === 9) {
    rawPhone = "93" + rawPhone;
  }

  const payLabel = sale.paymentType === "credit" ? "نسیه (قرض)" : (sale.paymentType === "partial" ? "نیمه (نقدی و قرض)" : "نقدی");
  const paidAmt = sale.paidAmount !== undefined ? sale.paidAmount : (sale.paymentType === "credit" ? 0 : sale.total);
  const debtAmt = sale.debtAmount !== undefined ? sale.debtAmount : (sale.paymentType === "credit" ? sale.total : 0);

  const itemsText = (sale.items && sale.items.length ? sale.items : [sale]).map(item =>
    `▫️ ${item.productName} | ${item.quantity} × ${item.unitPrice} = ${item.total} افغانی`
  ).join("\n");

  const msg = [
    `🏪 *سوپرمارکیت بلال* (شبرغان)`,
    `🧾 *بل فروش شماره:* #${sale.id}`,
    `📅 *تاریخ:* ${String(sale.createdAt || "").replace("T", " ").slice(0, 16)}`,
    `👤 *مشتری:* ${sale.customerName || "مشتری گذری"} (${payLabel})`,
    `-------------------------`,
    itemsText,
    `-------------------------`,
    Number(sale.discount || 0) > 0 ? `🎁 *تخفیف:* ${sale.discount} افغانی` : "",
    `💰 *مجموع قابل پرداخت:* ${sale.total} افغانی`,
    `✅ *پرداخت نقدی:* ${paidAmt} افغانی`,
    debtAmt > 0 ? `⚠️ *باقی‌مانده قرض این بل:* ${debtAmt} افغانی` : "",
    sale.dueDate ? `🗓️ *تاریخ وعده پرداخت:* ${sale.dueDate}` : "",
    `🙏 از خرید شما سپاسگزاریم!`
  ].filter(Boolean).join("\n");
  const waHost = "api." + "whatsapp.com";
  window.location.href = "https://" + waHost + "/send?phone=" + rawPhone + "&text=" + encodeURIComponent(msg);

}

function sendDebtReminderWhatsApp(customerId) {
  const c = appData.customers.find(x => Number(x.id) === Number(customerId));
  if (!c) return;

  let rawPhone = String(c.phone || "").replace(/\D/g, "");
  if (!rawPhone) {
    rawPhone = prompt(`شماره واتساپ برای «${c.name}» ثبت نشده است. شماره را وارد کنید:`) || "";
    rawPhone = rawPhone.replace(/\D/g, "");
  }
  if (!rawPhone) return;

  if (rawPhone.startsWith("0")) {
    rawPhone = "93" + rawPhone.slice(1);
  } else if (!rawPhone.startsWith("93") && rawPhone.length === 9) {
    rawPhone = "93" + rawPhone;
  }

  const msg = [
    `سلام و احترام خدمت شما *${c.name}* عزیز،`,
    `از طرف *سوپرمارکیت بلال* یادآوری می‌شود که طبق وعده قبلی (تاریخ ${c.dueDate})، مبلغ *${money(c.debt)}* بابت خرید قبلی نزد شما باقی است.`,
    `لطفاً جهت تصفیه حساب اقدام فرمایید. با سپاس 🙏`
  ].join("\n");

  const waHost = "web." + "whatsapp.com";
  window.open("https://" + waHost + "/send?phone=" + rawPhone + "&text=" + encodeURIComponent(msg), "_blank");


}





// ==========================================
// عمده‌فروشان
// ==========================================

function renderSuppliers() {
  const area = getEl("supplierTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "نام عمده‌فروش", "تماس", "آدرس / توضیحات", "بدهی ما", "عملیات"],
    appData.suppliers.map(s => `<tr>
      <td>${s.id}</td>
      <td>${safeText(s.name)}</td>
      <td>${safeText(s.phone)}</td>
      <td>${safeText(s.address || "")}</td>
      <td>${money(s.debt)}</td>
      <td>${actionButton("حذف", "delete-supplier", s.id)}</td>
    </tr>`)
  );

  const debtSel = getEl("debtSupplierId");
  if (debtSel) {
    const creditors = appData.suppliers.filter(s => Number(s.debt || 0) > 0);
    debtSel.innerHTML = '<option value="">انتخاب عمده‌فروش طلبکار</option>' +
      creditors.map(s => `<option value="${s.id}">${safeText(s.name)} (${money(s.debt)})</option>`).join("");
  }

  const supDataList = getEl("suppliersDataList");
  if (supDataList) {
    supDataList.innerHTML = appData.suppliers.map(s => `<option value="${safeText(s.name)}">`).join("");
  }
}

async function submitSupplier(event) {
  event.preventDefault();

  const name = getEl("supplierName").value.trim();
  const phone = getEl("supplierPhone").value.trim();
  const address = getEl("supplierAddress")?.value.trim() || "";
  if (!name) return;

  try {
    await addRecord("suppliers", {
      name, phone, address, debt: 0, createdAt: nowISO()
    });
    event.target.reset();
    await refreshApp();
    alert("عمده‌فروش ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

async function submitPaySupplier(event) {
  event.preventDefault();

  const id = Number(getEl("debtSupplierId")?.value || 0);
  const amount = Number(getEl("supplierPayAmount")?.value || 0);
  const sup = appData.suppliers.find(s => Number(s.id) === id);

  if (!sup || amount <= 0 || amount > Number(sup.debt || 0)) {
    return alert("مبلغ یا عمده‌فروش نامعتبر است.");
  }

  try {
    await updateRecord("suppliers", {
      ...sup,
      debt: Number(sup.debt) - amount
    });

    await addRecord("cashTransactions", {
      description: `پرداخت بدهی به ${sup.name}`,
      type: "expense",
      amount,
      createdAt: nowISO()
    });

    event.target.reset();
    await refreshApp();
    alert("پرداخت بدهی به عمده‌فروش ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// خرید عمده
// ==========================================

function calcPurchasePreview() {
  const qty = Number(getEl("purchaseQuantity")?.value || 0);
  const cost = Number(getEl("purchaseCost")?.value || 0);
  const paid = Number(getEl("purchasePaid")?.value || 0);
  const total = qty * cost;
  const debt = Math.max(0, total - paid);

  if (getEl("prevPurchaseTotal")) getEl("prevPurchaseTotal").textContent = money(total);
  if (getEl("prevPurchaseDebt")) getEl("prevPurchaseDebt").textContent = money(debt);
}

function renderPurchaseProductSearch(query = "") {
  const results = getEl("purchaseProductResults");
  if (!results) return;

  const q = String(query).trim().toLowerCase();

  const matches = appData.products.filter(p => {
    return (
      String(p.name || "").toLowerCase().includes(q) ||
      String(p.barcode || "").toLowerCase().includes(q) ||
      String(p.brand || "").toLowerCase().includes(q)
    );
  }).slice(0, 20);

  if (!appData.products.length) {
    results.innerHTML = "<p>هنوز جنسی ثبت نشده است. گزینه جنس جدید را فعال کنید.</p>";
    return;
  }

  if (!matches.length) {
    results.innerHTML = "<p>جنس پیدا نشد. اگر جنس جدید است، گزینه جنس جدید را فعال کنید.</p>";
    return;
  }

  results.innerHTML = matches.map(p => `
    <button type="button"
      data-purchase-product-id="${p.id}"
      style="display:block;width:100%;text-align:right;margin:4px 0;padding:9px;border:1px solid #ccc;border-radius:6px;background:#fff;color:#222;">
      ${safeText(p.name)}
      | بارکد: ${safeText(p.barcode || "-")}
      | برند: ${safeText(p.brand || "-")}
      | موجودی: ${Number(p.quantity || 0)}
    </button>
  `).join("");
}

function renderPurchases() {
  renderPurchaseProductSearch(getEl("purchaseProductSearch")?.value || "");
  if (getEl("purchaseDate") && !getEl("purchaseDate").value) {
    getEl("purchaseDate").value = todayISO();
  }

  const area = getEl("purchaseTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "جنس", "عمده‌فروش", "شماره بل", "تعداد", "قیمت واحد", "مجموع", "پرداختی", "باقی (قرض)", "تاریخ"],
    appData.purchases.map(p => `<tr>
      <td>${p.id}</td>
      <td>${safeText(p.productName)}</td>
      <td>${safeText(p.supplierName || "-")}</td>
      <td>${safeText(p.invoiceNo || "-")}</td>
      <td>${Number(p.quantity || 0)}</td>
      <td>${money(p.unitCost)}</td>
      <td>${money(p.total)}</td>
      <td>${money(p.paid)}</td>
      <td>${money(p.debt)}</td>
      <td>${safeText(String(p.purchaseDate || p.createdAt || "").slice(0, 10))}</td>
    </tr>`)
  );
}

async function submitPurchase(event) {
  event.preventDefault();

  const isNewProduct = getEl("purchaseNewProduct")?.checked || false;
  const quantity = Number(getEl("purchaseQuantity").value);
  const cost = Number(getEl("purchaseCost").value);
  const supplierName = getEl("purchaseSupplier").value.trim();
  const invoiceNo = getEl("purchaseInvoiceNo")?.value.trim() || "";
  const purchaseDate = getEl("purchaseDate")?.value || todayISO();
  const paid = Number(getEl("purchasePaid").value || 0);

  if (!Number.isInteger(quantity) || quantity < 1) return alert("تعداد خرید باید بیشتر از صفر باشد.");
  if (!Number.isFinite(cost) || cost <= 0) return alert("قیمت خرید باید بیشتر از صفر باشد.");
  if (!Number.isFinite(paid) || paid < 0) return alert("مبلغ پرداخت‌شده درست نیست.");

  const total = quantity * cost;
  if (paid > total) return alert("مبلغ پرداخت‌شده از مجموع خرید بیشتر است.");

  const purchaseForm = event.currentTarget;
  if (purchaseForm.dataset.submitting === "yes") return;
  purchaseForm.dataset.submitting = "yes";

  const submitButton = purchaseForm.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

  let product = null;
  let productId = 0;

  try {
    if (isNewProduct) {
      const newName = getEl("purchaseNewName").value.trim();
      const newBarcode = getEl("purchaseNewBarcode").value.trim();
      const newBrand = getEl("purchaseNewBrand").value.trim();
      const newUnit = getEl("purchaseNewUnit").value;
      const newPrice = Number(getEl("purchaseNewPrice").value);

      if (!newName) return alert("نام جنس جدید را وارد کنید.");
      if (!newUnit) return alert("واحد جنس را انتخاب کنید.");
      if (!Number.isFinite(newPrice) || newPrice < 0) return alert("قیمت فروش جنس را درست وارد کنید.");

      if (appData.products.some(p => p.name.trim().toLowerCase() === newName.toLowerCase())) {
        return alert("این جنس قبلاً ثبت شده است.");
      }

      if (newBarcode && appData.products.some(p => String(p.barcode || "").trim() === newBarcode)) {
        return alert("این بارکد قبلاً ثبت شده است.");
      }

      productId = await addRecord("products", {
        name: newName, barcode: newBarcode, brand: newBrand, unit: newUnit,
        costPrice: cost, price: newPrice, quantity: 0, minimumStock: 5,
        expiry: "", location: "", createdAt: nowISO()
      });

      product = {
        id: productId, name: newName, barcode: newBarcode,
        brand: newBrand, unit: newUnit, quantity: 0, costPrice: cost, price: newPrice
      };
    } else {
      productId = Number(getEl("purchaseProductId").value);
      product = appData.products.find(p => Number(p.id) === productId);
      if (!product) return alert("لطفاً یک جنس را انتخاب کنید یا گزینه جنس جدید را فعال کنید.");
    }

    const oldQty = Number(product.quantity || 0);
    const newQty = oldQty + quantity;
    const oldCost = Number(product.costPrice || 0);
    const averageCost = newQty > 0 ? ((oldQty * oldCost) + (quantity * cost)) / newQty : cost;

    let supplier = appData.suppliers.find(s =>
      String(s.name || "").trim().toLowerCase() === supplierName.toLowerCase()
    );

    if (!supplier && supplierName && total > paid) {
      const newSupId = await addRecord("suppliers", {
        name: supplierName, phone: "", address: "", debt: 0, createdAt: nowISO()
      });
      supplier = { id: newSupId, name: supplierName, debt: 0 };
    }

    await updateRecord("products", { ...product, quantity: newQty, costPrice: averageCost });

    await addRecord("purchases", {
      productId, productName: product.name, quantity, unitCost: cost,
      total, paid, debt: total - paid, supplierName, invoiceNo, purchaseDate,
      supplierId: supplier ? supplier.id : null, createdAt: nowISO()
    });

    await addInventoryMovement({
      productId, productName: product.name, type: "purchase", quantity,
      note: isNewProduct ? "ثبت جنس جدید همراه با خرید اولیه" : `خرید عمده (بل: ${invoiceNo || "-"})`,
      createdAt: nowISO()
    });

    if (paid > 0) {
      await addRecord("cashTransactions", {
        description: `خرید عمده: ${product.name}`,
        type: "expense",
        amount: paid,
        createdAt: nowISO()
      });
    }

    if (supplier && total > paid) {
      await updateRecord("suppliers", {
        ...supplier,
        debt: Number(supplier.debt || 0) + (total - paid)
      });
    }

    event.target.reset();
    if (getEl("purchaseProductId")) getEl("purchaseProductId").value = "";
    if (getEl("purchaseProductSearch")) getEl("purchaseProductSearch").value = "";
    if (getEl("purchaseNewProductFields")) getEl("purchaseNewProductFields").style.display = "none";
    calcPurchasePreview();

    await refreshApp();
    alert("خرید عمده با موفقیت ثبت شد.");
  } catch (error) {
    alert("خطا در ثبت خرید: " + error.message);
  } finally {
    purchaseForm.dataset.submitting = "no";
    if (submitButton) submitButton.disabled = false;
  }
}

document.addEventListener("input", event => {
  if (event.target.id === "saleCustomerName") {
    const name = event.target.value.trim().toLowerCase();
    const cust = appData.customers.find(c => String(c.name || "").trim().toLowerCase() === name);
    if (cust && cust.phone && getEl("saleCustomerPhone")) {
      getEl("saleCustomerPhone").value = cust.phone;
    }
  }

  if (event.target.id === "purchaseProductSearch") {
    if (getEl("purchaseProductId")) getEl("purchaseProductId").value = "";
    renderPurchaseProductSearch(event.target.value);
  }

  if (event.target.id === "saleBarcodeSearch") {
    const q = event.target.value.trim().toLowerCase();
    const select = getEl("saleProductId");
    if (!select || !q) return;

    const exactBarcode = appData.products.find(p => String(p.barcode || "").toLowerCase() === q);
    if (exactBarcode) {
      select.value = exactBarcode.id;
      updateSaleItemPreview();

      if (Number(exactBarcode.quantity || 0) < 1) {
        alert(`موجودی «${exactBarcode.name}» در گدام تمام شده است!`);
        event.target.value = "";
        return;
      }

      const existing = saleCart.find(x => x.productId === Number(exactBarcode.id));
      const newQty = (existing ? existing.quantity : 0) + 1;

      if (newQty > Number(exactBarcode.quantity || 0)) {
        alert(`موجودی کافی نیست. حداکثر موجودی: ${Number(exactBarcode.quantity || 0)}`);
        event.target.value = "";
        return;
      }

      const unitPrice = Number(exactBarcode.price || 0);
      const costPrice = Number(exactBarcode.costPrice || 0);

      if (existing) {
        existing.quantity = newQty;
        existing.total = newQty * unitPrice;
        existing.costTotal = newQty * costPrice;
      } else {
        saleCart.push({
          productId: Number(exactBarcode.id),
          productName: exactBarcode.name,
          quantity: 1,
          unitPrice,
          total: unitPrice,
          costTotal: costPrice
        });
      }

      renderSaleCart();
      event.target.value = "";
      return;
    }

    const matchName = appData.products.find(p => String(p.name || "").toLowerCase().includes(q));
    if (matchName) {
      select.value = matchName.id;
      updateSaleItemPreview();
    }
  }
});

document.addEventListener("change", event => {
  if (event.target.id === "purchaseNewProduct") {
    const fields = getEl("purchaseNewProductFields");
    const search = getEl("purchaseProductSearch");
    const results = getEl("purchaseProductResults");
    const hiddenId = getEl("purchaseProductId");

    if (fields) fields.style.display = event.target.checked ? "block" : "none";
    if (event.target.checked) {
      if (hiddenId) hiddenId.value = "";
      if (search) search.value = "";
      if (results) results.innerHTML = "";
    } else {
      renderPurchaseProductSearch(search?.value || "");
    }
  }
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-purchase-product-id]");
  if (!button) return;

  const id = button.dataset.purchaseProductId;
  const product = appData.products.find(p => String(p.id) === String(id));
  if (!product) return;

  if (getEl("purchaseProductId")) getEl("purchaseProductId").value = product.id;
  if (getEl("purchaseProductSearch")) getEl("purchaseProductSearch").value = product.name;
  if (getEl("purchaseProductResults")) {
    getEl("purchaseProductResults").innerHTML = `<p>جنس انتخاب‌شده: <strong>${safeText(product.name)}</strong></p>`;
  }
  if (getEl("purchaseNewProduct")) getEl("purchaseNewProduct").checked = false;
  if (getEl("purchaseNewProductFields")) getEl("purchaseNewProductFields").style.display = "none";
});

// ==========================================
// مصارف
// ==========================================

function renderExpenses() {
  const area = getEl("expensesList");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "دسته‌بندی", "شرح مصرف", "مبلغ", "تاریخ"],
    appData.expenses.map(e => `<tr>
      <td>${e.id}</td>
      <td>${safeText(e.category || "عمومی")}</td>
      <td>${safeText(e.name)}</td>
      <td>${money(e.amount)}</td>
      <td>${safeText(String(e.createdAt || "").replace("T", " ").slice(0, 16))}</td>
    </tr>`)
  );
}

async function submitExpense(event) {
  event.preventDefault();

  const category = getEl("expenseCategory")?.value || "سایر مصارف";
  const name = getEl("expenseName").value.trim();
  const amount = numberValue("expenseAmount");

  if (!name || !Number.isFinite(amount) || amount <= 0) {
    return alert("شرح و مبلغ مصرف را درست وارد کنید.");
  }

  try {
    await addRecord("expenses", { category, name, amount, createdAt: nowISO() });
    await addRecord("cashTransactions", {
      description: `مصرف (${category}): ${name}`,
      type: "expense",
      amount,
      createdAt: nowISO()
    });
    event.target.reset();
    await refreshApp();
    alert("مصرف ثبت شد و از صندوق کسر گردید.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// گدام (موجودی، ضایعات و مرجوعی)
// ==========================================

function renderWarehouse() {
  const select = getEl("adjustProductId");
  if (select) {
    const oldVal = select.value;
    select.innerHTML = '<option value="">ابتدا جنس را انتخاب کنید</option>' +
      appData.products.map(p => `<option value="${p.id}">${safeText(p.name)} (موجودی: ${Number(p.quantity || 0)})</option>`).join("");
    if (appData.products.some(p => String(p.id) === oldVal)) select.value = oldVal;
  }

  const area = getEl("warehouseTable");
  if (area) {
    area.innerHTML = tableHTML(
      ["جنس", "موجودی", "واحد", "قیمت خرید", "ارزش موجودی", "وضعیت"],
      appData.products.map(p => {
        const qty = Number(p.quantity || 0);
        const minimum = Number(p.minimumStock || 0);
        const status = qty <= minimum ? "موجودی کم" : "موجود";

        return `<tr>
          <td>${safeText(p.name)}</td>
          <td>${qty}</td>
          <td>${safeText(p.unit || "عدد")}</td>
          <td>${money(p.costPrice)}</td>
          <td>${money(qty * Number(p.costPrice || 0))}</td>
          <td>${status}</td>
        </tr>`;
      })
    );
  }

  const histArea = getEl("inventoryHistoryTable");
  if (histArea) {
    const typeLabels = {
      purchase: "خرید عمده (+)",
      sale: "فروش (-)",
      damage: "ضایعات (-)",
      return: "مرجوعی (+)",
      adjustment: "موجودی اولیه/اصلاح"
    };
    const latestMoves = [...appData.inventory].reverse().slice(0, 30);
    histArea.innerHTML = tableHTML(
      ["شماره", "نام جنس", "نوع حرکت", "تعداد", "توضیحات", "تاریخ"],
      latestMoves.map(m => `<tr>
        <td>${m.id}</td>
        <td>${safeText(m.productName)}</td>
        <td>${typeLabels[m.type] || safeText(m.type)}</td>
        <td>${Number(m.quantity || 0)}</td>
        <td>${safeText(m.note || "")}</td>
        <td>${safeText(String(m.createdAt || "").replace("T", " ").slice(0, 16))}</td>
      </tr>`)
    );
  }
}

async function submitStockAdjust(event) {
  event.preventDefault();

  const productId = Number(getEl("adjustProductId")?.value || 0);
  const type = getEl("adjustType")?.value || "damage";
  const quantity = Number(getEl("adjustQuantity")?.value || 0);
  const note = getEl("adjustNote")?.value.trim() || "";

  const product = appData.products.find(p => Number(p.id) === productId);
  if (!product) return alert("لطفاً جنس را انتخاب کنید.");
  if (!Number.isInteger(quantity) || quantity < 1) return alert("تعداد باید بیشتر از صفر باشد.");

  const currentQty = Number(product.quantity || 0);
  if (type === "damage" && currentQty < quantity) {
    return alert("تعداد ضایعات از موجودی فعلی گدام بیشتر است.");
  }

  const newQty = type === "damage" ? currentQty - quantity : currentQty + quantity;

  try {
    await updateRecord("products", { ...product, quantity: newQty });

    await addInventoryMovement({
      productId,
      productName: product.name,
      type,
      quantity,
      note: (type === "damage" ? "ضایعات: " : "مرجوعی: ") + note,
      createdAt: nowISO()
    });

    if (type === "damage") {
      const lossAmount = quantity * Number(product.costPrice || 0);
      if (lossAmount > 0) {
        await addRecord("expenses", {
          category: "ضایعات گدام",
          name: `ضایعات کالا: ${product.name} (${quantity} عدد) - ${note}`,
          amount: lossAmount,
          createdAt: nowISO()
        });
      }
    }

    event.target.reset();
    await refreshApp();
    alert("تغییرات گدام با موفقیت ثبت شد.");
  } catch (error) {
    alert("خطا در ثبت گدام: " + error.message);
  }
}

// ==========================================
// صندوق، حسابداری و گزارش‌ها
// ==========================================

function renderCapital() {
  const area = getEl("capitalTable");
  if (!area) return;

  const income = appData.cashTransactions
    .filter(x => x.type === "income")
    .reduce((s, x) => s + Number(x.amount || 0), 0);

  const expense = appData.cashTransactions
    .filter(x => x.type === "expense")
    .reduce((s, x) => s + Number(x.amount || 0), 0);

  area.innerHTML = `
    <h3>مجموع دریافت‌ها: ${money(income)}</h3>
    <h3>مجموع پرداخت‌ها: ${money(expense)}</h3>
    <h3>مانده حرکت‌های ثبت‌شده صندوق: ${money(income - expense)}</h3>
    ${tableHTML(
      ["شرح", "نوع", "مبلغ", "تاریخ"],
      appData.cashTransactions.map(x => `<tr>
        <td>${safeText(x.description)}</td>
        <td>${x.type === "income" ? "دریافت" : "پرداخت"}</td>
        <td>${money(x.amount)}</td>
        <td>${safeText(String(x.createdAt || "").replace("T", " ").slice(0, 16))}</td>
      </tr>`)
    )}`;
}

function renderAccounting() {
  const area = getEl("accountingList");
  if (!area) return;

  const sales = appData.sales.reduce((s, x) => s + Number(x.total || 0), 0);
  const cost = appData.sales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const expenses = appData.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  const stock = appData.products.reduce((s, p) => s + Number(p.quantity || 0) * Number(p.costPrice || 0), 0);
  const customerDebt = appData.customers.reduce((s, c) => s + Number(c.debt || 0), 0);
  const supplierDebt = appData.suppliers.reduce((s, x) => s + Number(x.debt || 0), 0);

  area.innerHTML = `
    <p>مجموع فروش: <strong>${money(sales)}</strong></p>
    <p>بهای تمام‌شده اجناس فروخته‌شده: <strong>${money(cost)}</strong></p>
    <p>مفاد ناخالص: <strong>${money(sales - cost)}</strong></p>
    <p>مجموع مصارف: <strong>${money(expenses)}</strong></p>
    <p>مفاد خالص تخمینی: <strong>${money(sales - cost - expenses)}</strong></p>
    <p>ارزش موجودی گدام: <strong>${money(stock)}</strong></p>
    <p>طلب از مشتریان: <strong>${money(customerDebt)}</strong></p>
    <p>بدهی عمده‌فروشان: <strong>${money(supplierDebt)}</strong></p>`;
}

function renderReports() {
  const area = getEl("reportsList");
  if (!area) return;

  const start = getEl("reportStartDate")?.value || "";
  const end = getEl("reportEndDate")?.value || "";

  const inRange = item => {
    const d = String(item.createdAt || "").slice(0, 10);
    if (start && d < start) return false;
    if (end && d > end) return false;
    return true;
  };

  const filteredSales = appData.sales.filter(inRange);
  const filteredPurchases = appData.purchases.filter(inRange);
  const filteredExpenses = appData.expenses.filter(inRange);

  const salesTotal = filteredSales.reduce((s, x) => s + Number(x.total || 0), 0);
  const costTotal = filteredSales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const purchasesTotal = filteredPurchases.reduce((s, x) => s + Number(x.total || 0), 0);
  const expensesTotal = filteredExpenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  const netProfit = salesTotal - costTotal - expensesTotal;

  const summary = {};
  filteredSales.forEach(s => {
    const key = s.productName || "نامشخص";
    if (!summary[key]) summary[key] = { qty: 0, total: 0 };
    summary[key].qty += Number(s.quantity || 0);
    summary[key].total += Number(s.total || 0);
  });

  const topProducts = Object.entries(summary)
    .sort((a, b) => b[1].qty - a[1].qty)
    .slice(0, 5);

  const rangeLabel = (start || end)
    ? `از ${start || "ابتدا"} تا ${end || "امروز"}`
    : "کل دوره فعالیت فروشگاه";

  area.innerHTML = `
    <h3>خلاصه عملکرد (${rangeLabel})</h3>
    ${tableHTML(
      ["بخش", "تعداد یا مبلغ"],
      [
        `<tr><td>تعداد بل‌های فروش</td><td>${filteredSales.length}</td></tr>`,
        `<tr><td>مجموع فروش</td><td>${money(salesTotal)}</td></tr>`,
        `<tr><td>بهای تمام‌شده کالاهای فروخته‌شده</td><td>${money(costTotal)}</td></tr>`,
        `<tr><td>مجموع خرید عمده</td><td>${money(purchasesTotal)}</td></tr>`,
        `<tr><td>مجموع مصارف</td><td>${money(expensesTotal)}</td></tr>`,
        `<tr><td><strong>مفاد خالص این بازه</strong></td><td><strong>${money(netProfit)}</strong></td></tr>`
      ]
    )}
    <h3>۵ کالای پرفروش این بازه</h3>
    ${tableHTML(
      ["نام جنس", "تعداد فروش‌رفته", "مجموع فروش"],
      topProducts.map(([name, info]) => `<tr><td>${safeText(name)}</td><td>${info.qty}</td><td>${money(info.total)}</td></tr>`)
    )}`;
}

// ==========================================
// چاپ بل، اکسل، پشتیبان‌گیری و مدیریت دکمه‌ها
// ==========================================

function printSaleReceipt(sale) {
  const win = window.open("", "_blank", "width=350,height=500");
  if (!win) return alert("لطفاً اجازه باز شدن پنجره چاپ (Pop-up) را بدهید.");

  const sellerEmail = window.firebaseAuth?.currentUser?.email || "فروشنده";
  const payLabel = sale.paymentType === "credit" ? "نسیه" : (sale.paymentType === "partial" ? "نیمه (نقدی و قرض)" : "نقدی");
  const paidAmt = sale.paidAmount !== undefined ? sale.paidAmount : (sale.paymentType === "credit" ? 0 : sale.total);
  const debtAmt = sale.debtAmount !== undefined ? sale.debtAmount : (sale.paymentType === "credit" ? sale.total : 0);

  const rowsHTML = (sale.items && sale.items.length ? sale.items : [sale]).map(item => `
    <tr>
      <td>${safeText(item.productName)}</td>
      <td>${Number(item.quantity || 0)}</td>
      <td>${Number(item.unitPrice || 0)}</td>
      <td>${money(item.total)}</td>
    </tr>
  `).join("");

  win.document.write(`
    <html dir="rtl" lang="fa">
    <head>
      <title>بل فروش #${sale.id}</title>
      <style>
        body { font-family: Tahoma, sans-serif; padding: 15px; text-align: center; font-size: 13px; }
        h2 { margin: 0 0 4px; }
        p { margin: 4px 0; }
        hr { border: 1px dashed #333; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        td, th { padding: 5px; border-bottom: 1px solid #ddd; text-align: right; }
      </style>
    </head>
    <body>
      <h2>سوپرمارکیت بلال</h2>
      <p style="font-size:11px;color:#444;">شبرغان، افغانستان</p>
      <p>بل فروش شماره: <strong>${sale.id}</strong></p>
      <p>تاریخ: ${safeText(String(sale.createdAt || "").replace("T", " ").slice(0, 16))}</p>
      <p>مشتری: <strong>${safeText(sale.customerName || "مشتری گذری")}</strong> (${payLabel})</p>
      <p style="font-size:11px;">ثبت‌کننده: ${safeText(sellerEmail)}</p>
      <hr>
      <table>
        <tr><th>جنس</th><th>تعداد</th><th>قیمت</th><th>مجموع</th></tr>
        ${rowsHTML}
      </table>
      <hr>
      ${Number(sale.discount || 0) > 0 ? `<p>تخفیف: ${money(sale.discount)}</p>` : ""}
      <p style="font-size: 15px;"><strong>قابل پرداخت: ${money(sale.total)}</strong></p>
      <p>پرداخت نقدی: ${money(paidAmt)} | باقی قرض: ${money(debtAmt)}</p>
      ${sale.dueDate ? `<p>تاریخ وعده پرداخت: ${safeText(sale.dueDate)}</p>` : ""}
      <p>از خرید شما سپاسگزاریم!</p>
    </body>
    </html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 300);
}

function downloadBackupJSON() {
  const dataStr = JSON.stringify(appData, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `BelalSuperMarket_Backup_${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadSalesCSV() {
  const headers = ["شماره", "شرح اجناس", "مشتری", "نوع پرداخت", "تعداد کل", "تخفیف", "مجموع", "نقدی", "قرض", "تاریخ"];
  const rows = appData.sales.map(s => [
    s.id,
    `"${String(s.productName || "").replace(/"/g, '""')}"`,
    `"${String(s.customerName || "مشتری گذری").replace(/"/g, '""')}"`,
    s.paymentType || "cash",
    s.quantity || 0,
    s.discount || 0,
    s.total || 0,
    s.paidAmount ?? s.total,
    s.debtAmount ?? 0,
    s.createdAt || ""
  ].join(","));

  const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `BelalSuperMarket_Sales_${todayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadSampleProductsCSV() {
  const headers = ["نام جنس", "بارکد", "برند", "واحد", "قیمت خرید", "قیمت فروش", "موجودی فعلی", "حداقل موجودی", "تاریخ انقضا", "محل نگهداری"];
  const sampleRow = ["روغن ۵ لیتری", "1001", "بهار", "عدد", "450", "500", "20", "5", "2027-06-01", "قفسه ۱"];
  const csvContent = "\uFEFF" + [headers.join(","), sampleRow.join(",")].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Sample_Products_Belal.csv";
  a.click();
  URL.revokeObjectURL(url);
}

async function importProductsFromCSV() {
  const fileInput = getEl("productsCsvFile");
  const file = fileInput?.files?.[0];
  if (!file) return alert("لطفاً ابتدا فایل CSV را انتخاب کنید.");

  const text = await file.text();
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) return alert("فایل خالی است یا فقط سرستون دارد.");

  const sep = lines[0].includes(";") ? ";" : ",";
  let addedCount = 0;

  try {
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(sep).map(c => c.replace(/^"|"$/g, "").trim());
      const name = cols[0];
      if (!name) continue;

      const barcode = cols[1] || "";
      const brand = cols[2] || "";
      const unit = cols[3] || "عدد";
      const costPrice = Number(cols[4] || 0);
      const price = Number(cols[5] || 0);
      const quantity = Number(cols[6] || 0);
      const minimumStock = Number(cols[7] || 0);
      const expiry = cols[8] || "";
      const location = cols[9] || "";

      if (appData.products.some(p => p.name.trim().toLowerCase() === name.toLowerCase())) {
        continue;
      }

      const productId = await addRecord("products", {
        name, barcode, brand, unit, costPrice, price, quantity, minimumStock, expiry, location,
        createdAt: nowISO()
      });

      if (quantity > 0) {
        await addInventoryMovement({
          productName: name, productId, type: "adjustment",
          quantity, note: "ورود گروهی از فایل اکسل", createdAt: nowISO()
        });
      }
      addedCount++;
    }

    fileInput.value = "";
    await refreshApp();
    alert(`${addedCount} قلم جنس جدید با موفقیت از فایل اکسل وارد سیستم شد!`);
  } catch (error) {
    alert("خطا در خواندن فایل اکسل: " + error.message);
  }
}

async function resetAllSystemData() {
  const tables = ["products", "customers", "sales", "expenses", "categories", "purchases", "suppliers", "inventory", "cashTransactions"];
  try {
    for (const table of tables) {
      const records = await getAllRecords(table);
      for (const item of records) {
        await deleteRecord(table, item.id);
      }
      await window.firebaseDB.collection("systemCounters").doc(table).set({ lastId: 0 });
    }
    await refreshApp();
    alert("✅ تمام اطلاعات قبلی با موفقیت پاک شد و سیستم صفر گردید!");
  } catch (error) {
    alert("خطا در پاک کردن اطلاعات: " + error.message);
  }
}

document.addEventListener("click", async event => {
  const removeCartBtn = event.target.closest("[data-remove-cart]");
  if (removeCartBtn) {
    saleCart.splice(Number(removeCartBtn.dataset.removeCart), 1);
    renderSaleCart();
    return;
  }

  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const id = Number(button.dataset.id);

  if (action === "edit-product") {
    const p = appData.products.find(x => Number(x.id) === id);
    if (!p) return;

    const newPriceStr = prompt(`قیمت فروش جدید برای «${p.name}» (فعلی: ${p.price}):`, p.price);
    if (newPriceStr === null) return;
    const newPrice = Number(newPriceStr);

    const newCostStr = prompt(`قیمت خرید جدید برای «${p.name}» (فعلی: ${p.costPrice}):`, p.costPrice);
    if (newCostStr === null) return;
    const newCost = Number(newCostStr);

    const newMinStr = prompt(`حداقل موجودی هشدار (فعلی: ${p.minimumStock || 0}):`, p.minimumStock || 0);
    if (newMinStr === null) return;
    const newMin = Number(newMinStr);

    const newExpiry = prompt(`تاریخ انقضا جدید (مثال: 2027-05-20 یا خالی):`, p.expiry || "");
    if (newExpiry === null) return;

    if (!Number.isFinite(newPrice) || newPrice < 0 || !Number.isFinite(newCost) || newCost < 0 || !Number.isInteger(newMin) || newMin < 0) {
      return alert("اعداد واردشده معتبر نیستند.");
    }

    try {
      await updateRecord("products", { ...p, price: newPrice, costPrice: newCost, minimumStock: newMin, expiry: newExpiry.trim() });
      await refreshApp();
      alert("مشخصات جنس با موفقیت ویرایش شد.");
    } catch (error) {
      alert("خطا در ویرایش: " + error.message);
    }
  }

  if (action === "delete-product") {
    try {
      await deleteRecord("products", id);
      await refreshApp();
      alert("جنس با موفقیت حذف شد.");
    } catch (error) {
      alert("خطا در حذف جنس: " + error.message);
    }
  }

  if (action === "delete-customer") {
    const c = appData.customers.find(x => Number(x.id) === id);
    if (c && Number(c.debt || 0) > 0) {
      return alert("این مشتری هنوز قرض‌دار است و حذف آن مجاز نیست.");
    }
    try {
      await deleteRecord("customers", id);
      await refreshApp();
      alert("مشتری حذف شد.");
    } catch (error) {
      alert("خطا: " + error.message);
    }
  }

  if (action === "delete-supplier") {
    const s = appData.suppliers.find(x => Number(x.id) === id);
    if (s && Number(s.debt || 0) > 0) {
      return alert("به این عمده‌فروش بدهکار هستید و حذف آن مجاز نیست.");
    }
    try {
      await deleteRecord("suppliers", id);
      await refreshApp();
      alert("عمده‌فروش حذف شد.");
    } catch (error) {
      alert("خطا: " + error.message);
    }
  }

  if (action === "print-sale") {
    const sale = appData.sales.find(x => Number(x.id) === id);
    if (sale) printSaleReceipt(sale);
  }

  if (action === "wa-sale") {
    const sale = appData.sales.find(x => Number(x.id) === id);
    if (sale) sendReceiptToWhatsApp(sale);
  }
});

// ==========================================
// اتصال فرم‌ها، ورود و خروج
// ==========================================

function connectForm(id, handler) {
  const form = getEl(id);
  if (!form || form.dataset.connected === "yes") return;
  form.addEventListener("submit", handler);
  form.dataset.connected = "yes";
}

function connectAllForms() {
  connectForm("productForm", submitProduct);
  connectForm("addToCartForm", handleAddToCart);
  connectForm("checkoutSaleForm", handleCheckoutSale);
  connectForm("customerForm", submitCustomer);
  connectForm("payDebtForm", submitPayDebt);
  connectForm("expenseForm", submitExpense);
  connectForm("purchaseForm", submitPurchase);
  connectForm("supplierForm", submitSupplier);
  connectForm("paySupplierForm", submitPaySupplier);
  connectForm("stockAdjustForm", submitStockAdjust);

  connectForm("capitalForm", async event => {
    event.preventDefault();
    const description = getEl("capitalDescription").value.trim();
    const type = getEl("capitalType").value;
    const amount = numberValue("capitalAmount");
    if (!description || amount <= 0) return alert("معلومات صندوق را درست وارد کنید.");

    try {
      await addRecord("cashTransactions", { description, type, amount, createdAt: nowISO() });
      event.target.reset();
      await refreshApp();
      alert("حرکت صندوق ثبت شد.");
    } catch (error) {
      alert("خطا: " + error.message);
    }
  });
}

function connectAuthentication() {
  const loginForm = getEl("loginForm");

  if (loginForm && loginForm.dataset.connected !== "yes") {
    loginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const email = getEl("loginEmail").value.trim();
      const password = getEl("loginPassword").value;
      getEl("loginMessage").textContent = "در حال بررسی ورود...";

      try {
        const result = await window.firebaseAuth.signInWithEmailAndPassword(email, password);
        if (!ALLOWED_UIDS.includes(result.user.uid)) {
          await window.firebaseAuth.signOut();
          getEl("loginMessage").textContent = "این حساب اجازه ورود ندارد.";
          return;
        }
        getEl("loginMessage").textContent = "ورود موفقانه انجام شد.";
      } catch (error) {
        getEl("loginMessage").textContent = "ورود ناکام شد. ایمیل و رمز را بررسی کنید.";
      }
    });
    loginForm.dataset.connected = "yes";
  }

  window.firebaseAuth.onAuthStateChanged(async user => {
    if (user && ALLOWED_UIDS.includes(user.uid)) {
      setSystemVisibility(true);
      showPage("dashboard");
      try {
        await openDatabase();
        connectAllForms();
        await refreshApp();
      } catch (error) {
        alert("خطا در بازکردن سیستم: " + error.message);
      }
    } else {
      setSystemVisibility(false);
      if (user) await window.firebaseAuth.signOut();
    }
  });
}

async function logoutSystem() {
  if (!confirm("آیا می‌خواهید از سیستم خارج شوید؟")) return;
  try {
    await window.firebaseAuth.signOut();
    setSystemVisibility(false);
    if (getEl("loginForm")) getEl("loginForm").reset();
    if (getEl("loginMessage")) getEl("loginMessage").textContent = "شما با موفقیت از سیستم خارج شدید.";
  } catch (error) {
    alert("خطا در خروج از سیستم: " + error.message);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setSystemVisibility(false);
  connectAllForms();

  if (window.firebaseAuth) {
    connectAuthentication();
  } else {
    alert("اتصال Firebase برقرار نیست.");
  }
});

console.log("سیستم سوپرمارکیت بلال آماده است.");
// ==========================================
// اصلاح قطعی دکمه واتساپ (روی لینک و دکمه)
// ==========================================
document.addEventListener("click", function(e) {
  const el = e.target.closest("a, button");
  if (!el) return;
   const el = e.target.closest("a, button");
  if (!el || el.type === "submit") return;


  if (el.textContent.includes("واتساپ") || el.dataset.action === "wa-sale") {
    e.preventDefault();
    e.stopImmediatePropagation();

    const row = el.closest("tr");
    const saleId = Number(el.dataset.id || row?.cells?.[0]?.textContent || 0);
    const sale = appData.sales.find(x => Number(x.id) === saleId);

    if (!sale) return alert("اطلاعات این بل پیدا نشد.");

    let phone = String(sale.customerPhone || "").replace(/\D/g, "");
    if (!phone) {
      phone = prompt("شماره واتساپ مشتری را وارد کنید (مثلاً 0799123456):") || "";
      phone = phone.replace(/\D/g, "");
    }
    if (!phone) return;

    if (phone.startsWith("0")) phone = "93" + phone.slice(1);
    else if (!phone.startsWith("93") && phone.length === 9) phone = "93" + phone;

    const paidAmt = sale.paidAmount !== undefined ? sale.paidAmount : (sale.paymentType === "credit" ? 0 : sale.total);
    const debtAmt = sale.debtAmount !== undefined ? sale.debtAmount : (sale.paymentType === "credit" ? sale.total : 0);
    const promiseDate = sale.dueDate || sale.promiseDate || sale.paymentDate || "";

    const text = [
      "*سوپرمارکیت بلال (شبرغان)*",
      "━━━━━━━━━━━━━━━━━━",
      "🧾 *بل فروش شماره:* #" + sale.id,
      "👤 *مشتری:* " + (sale.customerName || "مشتری گذری"),
      "📦 *اجناس:* " + sale.productName,
      "━━━━━━━━━━━━━━━━━━",
      "💰 *مجموع قابل پرداخت:* " + sale.total + " افغانی",
      "💵 *پرداخت نقدی:* " + paidAmt + " افغانی",
      debtAmt > 0 ? ("⚠️ *باقی قرض:* " + debtAmt + " افغانی") : "",
      (debtAmt > 0 && promiseDate) ? ("⏳ *تاریخ وعده پرداخت:* " + promiseDate) : "",
      "━━━━━━━━━━━━━━━━━━",
      "🙏 *تشکر از خرید شما!*"
    ].filter(Boolean).join("\n");

    const host = "web." + "whatsapp.com";
    window.open("https://" + host + "/send?phone=" + phone + "&text=" + encodeURIComponent(text), "_blank");
  }
}, true);
