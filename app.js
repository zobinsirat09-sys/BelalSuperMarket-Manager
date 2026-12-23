// ==========================================
// سوپرمارکیت بلال - سیستم مدیریت اصلی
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
  categories: [],
  purchases: [],
  suppliers: [],
  inventory: [],
  cashTransactions: []
};

const $ = id => document.getElementById(id);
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
  if ($(id)) $(id).classList.add("active");

  document.querySelectorAll(".menu button").forEach(btn => {
    btn.classList.toggle("active-nav", btn.getAttribute("onclick")?.includes(`'${id}'`));
  });
}

function setSystemVisibility(loggedIn) {
  [".header", ".menu", ".container", "footer"].forEach(selector => {
    const el = document.querySelector(selector);
    if (el) el.style.display = loggedIn ? "" : "none";
  });

  if ($("loginSection")) {
    $("loginSection").style.display = loggedIn ? "none" : "block";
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
  return Number($(id)?.value || 0);
}

// ==========================================
// بارگذاری دیتابیس
// ==========================================

async function refreshApp() {
  if (!window.firebaseAuth?.currentUser ||
      !ALLOWED_UIDS.includes(window.firebaseAuth.currentUser.uid)) return;

  const tables = [
    "products", "customers", "sales", "expenses",
    "categories", "purchases", "suppliers",
    "inventory", "cashTransactions"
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
  renderCategories();
  renderPurchases();
  renderSuppliers();
  renderWarehouse();
  renderCapital();
  renderDashboard();
  renderAccounting();
  renderReports();
  updateProductCategoryOptions();
}

// ==========================================
// داشبورد
// ==========================================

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
    if ($(id)) $(id).textContent = value;
  });

  const low = appData.products.filter(p =>
    Number(p.quantity || 0) <= Number(p.minimumStock || 0)
  );

  if ($("lowStockList")) {
    $("lowStockList").innerHTML = tableHTML(
      ["جنس", "موجودی", "حداقل موجودی"],
      low.map(p => `<tr>
        <td>${safeText(p.name)}</td>
        <td>${Number(p.quantity || 0)} ${safeText(p.unit || "عدد")}</td>
        <td>${Number(p.minimumStock || 0)}</td>
      </tr>`)
    );
  }

  if ($("recentSales")) {
    const latest = [...appData.sales].reverse().slice(0, 5);
    $("recentSales").innerHTML = tableHTML(
      ["شرح فروش", "تعداد", "مجموع", "تاریخ"],
      latest.map(s => `<tr>
        <td>${safeText(s.productName)}</td>
        <td>${Number(s.quantity || 0)}</td>
        <td>${money(s.total)}</td>
        <td>${safeText(String(s.createdAt || "").replace("T", " ").slice(0, 16))}</td>
      </tr>`)
    );
  }

  if ($("expiringList")) {
    const limit = new Date();
    limit.setDate(limit.getDate() + 30);
    const soon = appData.products.filter(p => p.expiry && new Date(p.expiry) <= limit);
    $("expiringList").innerHTML = tableHTML(
      ["جنس", "موجودی", "انقضا"],
      soon.map(p => `<tr><td>${safeText(p.name)}</td><td>${p.quantity}</td><td>${safeText(p.expiry)}</td></tr>`)
    );
  }
}

// ==========================================
// اجناس
// ==========================================

function renderProducts() {
  const area = $("productsList");
  if (!area) return;

  const q = ($("productTableSearch")?.value || "").trim().toLowerCase();
  const list = q
    ? appData.products.filter(p =>
        String(p.name || "").toLowerCase().includes(q) ||
        String(p.barcode || "").toLowerCase().includes(q) ||
        String(p.brand || "").toLowerCase().includes(q) ||
        String(p.categoryName || "").toLowerCase().includes(q)
      )
    : appData.products;

  area.innerHTML = tableHTML(
    ["شماره", "نام جنس", "بارکد", "برند", "دسته", "واحد",
     "قیمت خرید", "قیمت فروش", "موجودی", "حداقل موجودی",
     "انقضا", "محل", "عملیات"],
    list.map(p => `<tr>
      <td>${p.id}</td>
      <td>${safeText(p.name)}</td>
      <td>${safeText(p.barcode)}</td>
      <td>${safeText(p.brand)}</td>
      <td>${safeText(p.categoryName || "")}</td>
      <td>${safeText(p.unit || "عدد")}</td>
      <td>${money(p.costPrice)}</td>
      <td>${money(p.price)}</td>
      <td>${Number(p.quantity || 0)}</td>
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

  const name = $("productName").value.trim();
  const barcode = $("productBarcode").value.trim();
  const brand = $("productBrand").value.trim();
  const categoryId = $("productCategory").value;
  const category = appData.categories.find(c =>
    String(c.id) === String(categoryId)
  );

  const unit = $("productUnit").value;
  const costPrice = numberValue("productCostPrice");
  const price = numberValue("productPrice");
  const quantity = numberValue("productQuantity");
  const minimumStock = numberValue("productMinimumStock");
  const expiry = $("productExpiry").value;
  const location = $("productLocation").value.trim();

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
      name, barcode, brand,
      categoryId: category ? category.id : null,
      categoryName: category ? category.name : "",
      unit, costPrice, price, quantity, minimumStock,
      expiry, location,
      createdAt: nowISO()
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
    await refreshApp();
    alert("جنس با موفقیت ثبت شد.");
  } catch (error) {
    alert("خطا در ثبت جنس: " + error.message);
  }
}

// ==========================================
// دسته‌بندی
// ==========================================

function renderCategories() {
  const area = $("categoryTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "نام دسته"],
    appData.categories.map(c => `<tr>
      <td>${c.id}</td><td>${safeText(c.name)}</td>
    </tr>`)
  );
}

function updateProductCategoryOptions() {
  const select = $("productCategory");
  if (!select) return;

  const selected = select.value;
  select.innerHTML =
    '<option value="">بدون دسته‌بندی</option>' +
    appData.categories.map(c =>
      `<option value="${c.id}">${safeText(c.name)}</option>`
    ).join("");

  select.value = selected;
}

async function submitCategory(event) {
  event.preventDefault();

  const name = $("categoryName").value.trim();
  if (!name) return;

  if (appData.categories.some(c =>
    c.name.toLowerCase() === name.toLowerCase()
  )) {
    return alert("این دسته قبلاً ثبت شده است.");
  }

  try {
    await addRecord("categories", { name, createdAt: nowISO() });
    event.target.reset();
    await refreshApp();
    alert("دسته‌بندی ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// مشتریان
// ==========================================

function renderCustomers() {
  const area = $("customersList");
  if (!area) return;

  const q = ($("customerTableSearch")?.value || "").trim().toLowerCase();
  const list = q
    ? appData.customers.filter(c =>
        String(c.name || "").toLowerCase().includes(q) ||
        String(c.phone || "").toLowerCase().includes(q)
      )
    : appData.customers;

  area.innerHTML = tableHTML(
    ["شماره", "نام مشتری", "تماس", "قرض"],
    list.map(c => `<tr>
      <td>${c.id}</td>
      <td>${safeText(c.name)}</td>
      <td>${safeText(c.phone)}</td>
      <td>${money(c.debt)}</td>
    </tr>`)
  );

  const debtSel = $("debtCustomerId");
  if (debtSel) {
    const debtors = appData.customers.filter(c => Number(c.debt || 0) > 0);
    debtSel.innerHTML = '<option value="">انتخاب مشتری قرض‌دار</option>' +
      debtors.map(c => `<option value="${c.id}">${safeText(c.name)} (${money(c.debt)})</option>`).join("");
  }
}

async function submitCustomer(event) {
  event.preventDefault();

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  if (!name) return alert("نام مشتری را وارد کنید.");

  try {
    await addRecord("customers", {
      name, phone, debt: 0, createdAt: nowISO()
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

  const id = Number($("debtCustomerId")?.value || 0);
  const amount = Number($("debtPayAmount")?.value || 0);
  const cust = appData.customers.find(c => Number(c.id) === id);

  if (!cust || amount <= 0 || amount > Number(cust.debt || 0)) {
    return alert("مبلغ یا مشتری نامعتبر است.");
  }

  try {
    await updateRecord("customers", {
      ...cust,
      debt: Number(cust.debt) - amount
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
// فروش (سبد خرید چندقلمی - نقدی و نسیه)
// ==========================================

let saleCart = [];

function renderSaleCart() {
  const area = $("saleCartList");
  const totalEl = $("saleCartTotal");
  if (!area) return;

  const grandTotal = saleCart.reduce((s, item) => s + item.total, 0);
  if (totalEl) totalEl.textContent = "مجموع کل بل: " + money(grandTotal);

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
  const select = $("saleProductId");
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
  }

  const custSelect = $("saleCustomerId");
  if (custSelect) {
    const oldCust = custSelect.value;
    custSelect.innerHTML = '<option value="">مشتری گذری (فروش نقدی)</option>' +
      appData.customers.map(c => `<option value="${c.id}">${safeText(c.name)}</option>`).join("");
    if (appData.customers.some(c => String(c.id) === oldCust)) custSelect.value = oldCust;
  }

  renderSaleCart();

  const area = $("salesList");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "شرح اجناس", "مشتری", "نوع", "تعداد کل", "مجموع", "تاریخ", "عملیات"],
    appData.sales.map(s => `<tr>
      <td>${s.id}</td>
      <td>${safeText(s.productName)}</td>
      <td>${safeText(s.customerName || "مشتری گذری")}</td>
      <td>${s.paymentType === "credit" ? "نسیه" : "نقدی"}</td>
      <td>${Number(s.quantity || 0)}</td>
      <td>${money(s.total)}</td>
      <td>${safeText(String(s.createdAt || "").replace("T", " ").slice(0, 16))}</td>
      <td>${actionButton("چاپ بل", "print-sale", s.id)}</td>
    </tr>`)
  );
}

function handleAddToCart(event) {
  event.preventDefault();

  const productId = Number($("saleProductId").value);
  const quantity = Number($("saleQuantity").value);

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
  if ($("saleBarcodeSearch")) $("saleBarcodeSearch").value = "";
  if ($("saleQuantity")) $("saleQuantity").value = "1";
  $("saleBarcodeSearch")?.focus();
}

async function handleCheckoutSale(event) {
  event.preventDefault();

  if (!saleCart.length) return alert("سبد خرید خالی است! ابتدا اجناس را به سبد اضافه کنید.");

  const customerId = Number($("saleCustomerId")?.value || 0);
  const paymentType = $("salePaymentType")?.value || "cash";
  const customer = appData.customers.find(c => Number(c.id) === customerId);

  if (paymentType === "credit" && !customer) {
    return alert("برای فروش نسیه باید یک مشتری را از فهرست انتخاب کنید.");
  }

  const grandTotal = saleCart.reduce((s, x) => s + x.total, 0);
  const grandCost = saleCart.reduce((s, x) => s + x.costTotal, 0);
  const totalQty = saleCart.reduce((s, x) => s + x.quantity, 0);
  const customerName = customer ? customer.name : "مشتری گذری";
  const summaryNames = saleCart.map(x => `${x.productName} (${x.quantity})`).join("، ");

  try {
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
        note: paymentType === "credit" ? `فروش نسیه به ${customerName}` : "فروش نقدی",
        createdAt: nowISO()
      });
    }

    const saleId = await addRecord("sales", {
      productName: summaryNames,
      items: saleCart,
      customerId: customer ? customer.id : null,
      customerName,
      paymentType,
      quantity: totalQty,
      unitPrice: grandTotal / (totalQty || 1),
      total: grandTotal,
      costTotal: grandCost,
      createdAt: nowISO()
    });

    if (paymentType === "cash") {
      await addRecord("cashTransactions", {
        description: `فروش نقدی (بل #${saleId})`,
        type: "income",
        amount: grandTotal,
        createdAt: nowISO()
      });
    } else if (paymentType === "credit" && customer) {
      await updateRecord("customers", {
        ...customer,
        debt: Number(customer.debt || 0) + grandTotal
      });
    }

    const receiptData = {
      id: saleId,
      productName: summaryNames,
      items: [...saleCart],
      customerName,
      paymentType,
      quantity: totalQty,
      unitPrice: grandTotal,
      total: grandTotal,
      createdAt: nowISO()
    };

    saleCart = [];
    event.target.reset();
    await refreshApp();

    if (confirm(`فروش با موفقیت ثبت شد! مجموع: ${money(grandTotal)}\nآیا بل چاپ شود؟`)) {
      printSaleReceipt(receiptData);
    }
  } catch (error) {
    alert("خطا در ثبت فروش: " + error.message);
  }
}

// ==========================================
// عمده‌فروشان
// ==========================================

function renderSuppliers() {
  const area = $("supplierTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "نام عمده‌فروش", "تماس", "بدهی"],
    appData.suppliers.map(s => `<tr>
      <td>${s.id}</td>
      <td>${safeText(s.name)}</td>
      <td>${safeText(s.phone)}</td>
      <td>${money(s.debt)}</td>
    </tr>`)
  );

  const debtSel = $("debtSupplierId");
  if (debtSel) {
    const creditors = appData.suppliers.filter(s => Number(s.debt || 0) > 0);
    debtSel.innerHTML = '<option value="">انتخاب عمده‌فروش طلبکار</option>' +
      creditors.map(s => `<option value="${s.id}">${safeText(s.name)} (${money(s.debt)})</option>`).join("");
  }
}

async function submitSupplier(event) {
  event.preventDefault();

  const name = $("supplierName").value.trim();
  const phone = $("supplierPhone").value.trim();
  if (!name) return;

  try {
    await addRecord("suppliers", {
      name, phone, debt: 0, createdAt: nowISO()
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

  const id = Number($("debtSupplierId")?.value || 0);
  const amount = Number($("supplierPayAmount")?.value || 0);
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
// خرید عمده (با محاسبه زنده باقی‌مانده و تاریخ)
// ==========================================

function calcPurchasePreview() {
  const qty = Number($("purchaseQuantity")?.value || 0);
  const cost = Number($("purchaseCost")?.value || 0);
  const paid = Number($("purchasePaid")?.value || 0);
  const total = qty * cost;
  const debt = Math.max(0, total - paid);

  if ($("prevPurchaseTotal")) $("prevPurchaseTotal").textContent = money(total);
  if ($("prevPurchaseDebt")) $("prevPurchaseDebt").textContent = money(debt);
}

function renderPurchaseProductSearch(query = "") {
  const results = $("purchaseProductResults");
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
  renderPurchaseProductSearch($("purchaseProductSearch")?.value || "");
  if ($("purchaseDate") && !$("purchaseDate").value) {
    $("purchaseDate").value = todayISO();
  }

  const area = $("purchaseTable");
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

  const isNewProduct = $("purchaseNewProduct")?.checked || false;
  const quantity = Number($("purchaseQuantity").value);
  const cost = Number($("purchaseCost").value);
  const supplierName = $("purchaseSupplier").value.trim();
  const invoiceNo = $("purchaseInvoiceNo")?.value.trim() || "";
  const purchaseDate = $("purchaseDate")?.value || todayISO();
  const paid = Number($("purchasePaid").value || 0);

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
      const newName = $("purchaseNewName").value.trim();
      const newBarcode = $("purchaseNewBarcode").value.trim();
      const newBrand = $("purchaseNewBrand").value.trim();
      const newUnit = $("purchaseNewUnit").value;
      const newPrice = Number($("purchaseNewPrice").value);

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
        name: newName, barcode: newBarcode, brand: newBrand,
        categoryId: null, categoryName: "", unit: newUnit,
        costPrice: cost, price: newPrice, quantity: 0, minimumStock: 5,
        expiry: "", location: "", createdAt: nowISO()
      });

      product = {
        id: productId, name: newName, barcode: newBarcode,
        brand: newBrand, unit: newUnit, quantity: 0, costPrice: cost, price: newPrice
      };
    } else {
      productId = Number($("purchaseProductId").value);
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
    if ($("purchaseProductId")) $("purchaseProductId").value = "";
    if ($("purchaseProductSearch")) $("purchaseProductSearch").value = "";
    if ($("purchaseNewProductFields")) $("purchaseNewProductFields").style.display = "none";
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
  if (event.target.id === "purchaseProductSearch") {
    if ($("purchaseProductId")) $("purchaseProductId").value = "";
    renderPurchaseProductSearch(event.target.value);
  }

  if (event.target.id === "saleBarcodeSearch") {
    const q = event.target.value.trim().toLowerCase();
    const select = $("saleProductId");
    if (!select || !q) return;

    const exactBarcode = appData.products.find(p => String(p.barcode || "").toLowerCase() === q);
    if (exactBarcode) {
      select.value = exactBarcode.id;
      updateSaleItemPreview();
      $("saleQuantity")?.focus();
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
    const fields = $("purchaseNewProductFields");
    const search = $("purchaseProductSearch");
    const results = $("purchaseProductResults");
    const hiddenId = $("purchaseProductId");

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

  if ($("purchaseProductId")) $("purchaseProductId").value = product.id;
  if ($("purchaseProductSearch")) $("purchaseProductSearch").value = product.name;
  if ($("purchaseProductResults")) {
    $("purchaseProductResults").innerHTML = `<p>جنس انتخاب‌شده: <strong>${safeText(product.name)}</strong></p>`;
  }
  if ($("purchaseNewProduct")) $("purchaseNewProduct").checked = false;
  if ($("purchaseNewProductFields")) $("purchaseNewProductFields").style.display = "none";
});

// ==========================================
// مصارف
// ==========================================

function renderExpenses() {
  const area = $("expensesList");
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

  const category = $("expenseCategory")?.value || "سایر مصارف";
  const name = $("expenseName").value.trim();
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
  const select = $("adjustProductId");
  if (select) {
    const oldVal = select.value;
    select.innerHTML = '<option value="">ابتدا جنس را انتخاب کنید</option>' +
      appData.products.map(p => `<option value="${p.id}">${safeText(p.name)} (موجودی: ${Number(p.quantity || 0)})</option>`).join("");
    if (appData.products.some(p => String(p.id) === oldVal)) select.value = oldVal;
  }

  const area = $("warehouseTable");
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

  const histArea = $("inventoryHistoryTable");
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

  const productId = Number($("adjustProductId")?.value || 0);
  const type = $("adjustType")?.value || "damage";
  const quantity = Number($("adjustQuantity")?.value || 0);
  const note = $("adjustNote")?.value.trim() || "";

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
  const area = $("capitalTable");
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
  const area = $("accountingList");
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
  const area = $("reportsList");
  if (!area) return;

  const start = $("reportStartDate")?.value || "";
  const end = $("reportEndDate")?.value || "";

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
// چاپ بل، اکسل، پشتیبان‌گیری و دکمه‌های عملیات
// ==========================================

function printSaleReceipt(sale) {
  const win = window.open("", "_blank", "width=350,height=500");
  if (!win) return alert("لطفاً اجازه باز شدن پنجره چاپ (Pop-up) را بدهید.");

  const sellerEmail = window.firebaseAuth?.currentUser?.email || "فروشنده";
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
      <p>مشتری: <strong>${safeText(sale.customerName || "مشتری گذری")}</strong> (${sale.paymentType === "credit" ? "نسیه" : "نقدی"})</p>
      <p style="font-size:11px;">ثبت‌کننده: ${safeText(sellerEmail)}</p>
      <hr>
      <table>
        <tr><th>جنس</th><th>تعداد</th><th>قیمت</th><th>مجموع</th></tr>
        ${rowsHTML}
      </table>
      <hr>
      ${Number(sale.discount || 0) > 0 ? `<p>تخفیف: ${money(sale.discount)}</p>` : ""}
      <p style="font-size: 15px;"><strong>قابل پرداخت: ${money(sale.total)}</strong></p>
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
  const headers = ["شماره", "شرح اجناس", "مشتری", "نوع پرداخت", "تعداد کل", "تخفیف", "مجموع (افغانی)", "تاریخ"];
  const rows = appData.sales.map(s => [
    s.id,
    `"${String(s.productName || "").replace(/"/g, '""')}"`,
    `"${String(s.customerName || "مشتری گذری").replace(/"/g, '""')}"`,
    s.paymentType === "credit" ? "نسیه" : "نقدی",
    s.quantity || 0,
    s.discount || 0,
    s.total || 0,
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
  const fileInput = $("productsCsvFile");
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
        name, barcode, brand, categoryId: null, categoryName: "",
        unit, costPrice, price, quantity, minimumStock, expiry, location,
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
  if (!confirm("آیا مطمئن هستید که می‌خواهید تمام اطلاعات ثبت‌شده را پاک کنید؟")) return;
  if (prompt("برای تایید نهایی، کلمه «حذف» را بنویسید:") !== "حذف") return alert("عملیات لغو شد.");

  const tables = ["products", "customers", "sales", "expenses", "categories", "purchases", "suppliers", "inventory", "cashTransactions"];
  try {
    for (const table of tables) {
      const records = await getAllRecords(table);
      for (const item of records) await deleteRecord(table, item.id);
      await window.firebaseDB.collection("systemCounters").doc(table).set({ lastId: 0 });
    }
    await refreshApp();
    alert("تمام اطلاعات قبلی با موفقیت پاک شد!");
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
    if (!confirm("آیا از حذف این جنس مطمئن هستید؟")) return;
    try {
      await deleteRecord("products", id);
      await refreshApp();
      alert("جنس با موفقیت حذف شد.");
    } catch (error) {
      alert("خطا در حذف جنس: " + error.message);
    }
  }

  if (action === "delete-category") {
    if (!confirm("آیا از حذف این دسته‌بندی مطمئن هستید؟")) return;
    try {
      await deleteRecord("categories", id);
      await refreshApp();
      alert("دسته‌بندی حذف شد.");
    } catch (error) {
      alert("خطا: " + error.message);
    }
  }

  if (action === "delete-customer") {
    const c = appData.customers.find(x => Number(x.id) === id);
    if (c && Number(c.debt || 0) > 0) {
      return alert("این مشتری هنوز قرض‌دار است و حذف آن مجاز نیست.");
    }
    if (!confirm("آیا از حذف این مشتری مطمئن هستید؟")) return;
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
    if (!confirm("آیا از حذف این عمده‌فروش مطمئن هستید؟")) return;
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
});

// ==========================================
// اتصال فرم‌ها، ورود و خروج
// ==========================================

function connectForm(id, handler) {
  const form = $(id);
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
  connectForm("categoryForm", submitCategory);
  connectForm("purchaseForm", submitPurchase);
  connectForm("supplierForm", submitSupplier);
  connectForm("paySupplierForm", submitPaySupplier);
  connectForm("stockAdjustForm", submitStockAdjust);

  connectForm("capitalForm", async event => {
    event.preventDefault();
    const description = $("capitalDescription").value.trim();
    const type = $("capitalType").value;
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
  const loginForm = $("loginForm");

  if (loginForm && loginForm.dataset.connected !== "yes") {
    loginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const email = $("loginEmail").value.trim();
      const password = $("loginPassword").value;
      $("loginMessage").textContent = "در حال بررسی ورود...";

      try {
        const result = await window.firebaseAuth.signInWithEmailAndPassword(email, password);
        if (!ALLOWED_UIDS.includes(result.user.uid)) {
          await window.firebaseAuth.signOut();
          $("loginMessage").textContent = "این حساب اجازه ورود ندارد.";
          return;
        }
        $("loginMessage").textContent = "ورود موفقانه انجام شد.";
      } catch (error) {
        $("loginMessage").textContent = "ورود ناکام شد. ایمیل و رمز را بررسی کنید.";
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
    if ($("loginForm")) $("loginForm").reset();
    if ($("loginMessage")) $("loginMessage").textContent = "شما با موفقیت از سیستم خارج شدید.";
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
