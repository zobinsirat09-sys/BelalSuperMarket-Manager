
// ==========================================
// سوپرمارکیت بلال - برنامه اصلی
// ==========================================

const OWNER_UID = "uhCE2eQzK9NmOKCeNKRrVyq1pla2";

let appData = {
  products: [],
  customers: [],
  sales: [],
  expenses: [],
  categories: [],
  purchases: [],
  suppliers: [],
  inventory: []
};

const $ = id => document.getElementById(id);

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function money(value) {
  return Number(value || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2
  }) + " افغانی";
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const page = $(pageId);
  if (page) page.classList.add("active");
}

function setSystemVisibility(isLoggedIn) {
  [".header", ".menu", ".container", "footer"].forEach(selector => {
    const element = document.querySelector(selector);
    if (element) element.style.display = isLoggedIn ? "" : "none";
  });

  if ($("loginSection")) {
    $("loginSection").style.display = isLoggedIn ? "none" : "block";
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

function addActionButton(text, action, id) {
  return `<button type="button" data-action="${action}" data-id="${id}">${text}</button>`;
}

// ==========================================
// بارگذاری معلومات
// ==========================================

async function refreshApp() {
  if (!window.firebaseAuth?.currentUser ||
      window.firebaseAuth.currentUser.uid !== OWNER_UID) return;

  const tables = Object.keys(appData);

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
  renderDashboard();
  renderWarehouse();
  renderAccounting();
  renderReports();
}

// ==========================================
// داشبورد
// ==========================================

function renderDashboard() {
  const today = todayISO();

  const todaySales = appData.sales
    .filter(s => String(s.createdAt || "").slice(0, 10) === today)
    .reduce((sum, s) => sum + Number(s.total || 0), 0);

  const todayPurchases = appData.purchases
    .filter(p => String(p.createdAt || "").slice(0, 10) === today)
    .reduce((sum, p) => sum + Number(p.total || 0), 0);

  const todayExpenses = appData.expenses
    .filter(e => String(e.createdAt || "").slice(0, 10) === today)
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const inventoryValue = appData.products.reduce(
    (sum, p) => sum + Number(p.quantity || 0) * Number(p.costPrice || 0), 0
  );

  const customerDebt = appData.customers.reduce(
    (sum, c) => sum + Number(c.debt || 0), 0
  );

  const supplierDebt = appData.suppliers.reduce(
    (sum, s) => sum + Number(s.debt || 0), 0
  );

  const totalExpenses = appData.expenses.reduce(
    (sum, e) => sum + Number(e.amount || 0), 0
  );

  const estimatedProfit = appData.sales.reduce(
    (sum, s) => sum + Number(s.total || 0) -
      Number(s.costTotal || 0), 0
  ) - totalExpenses;

  const values = {
    productCount: appData.products.length,
    customerCount: appData.customers.length,
    salesCount: appData.sales.length,
    todaySales: money(todaySales),
    todayPurchases: money(todayPurchases),
    todayExpenses: money(todayExpenses),
    inventoryValue: money(inventoryValue),
    customerDebt: money(customerDebt),
    supplierDebt: money(supplierDebt),
    netProfit: money(estimatedProfit)
  };

  Object.entries(values).forEach(([id, value]) => {
    if ($(id)) $(id).textContent = value;
  });

  const lowStock = appData.products.filter(p =>
    Number(p.quantity || 0) <= Number(p.minimumStock || 0)
  );

  if ($("lowStockList")) {
    $("lowStockList").innerHTML = lowStock.length
      ? tableHTML(
          ["جنس", "موجودی", "حداقل موجودی"],
          lowStock.map(p => `<tr>
            <td>${safeText(p.name)}</td>
            <td>${Number(p.quantity || 0)}</td>
            <td>${Number(p.minimumStock || 0)}</td>
          </tr>`)
        )
      : "<p>جنس کم‌موجودی وجود ندارد.</p>";
  }

  if ($("recentSales")) {
    const latest = [...appData.sales].reverse().slice(0, 5);
    $("recentSales").innerHTML = tableHTML(
      ["جنس", "تعداد", "مجموع", "تاریخ"],
      latest.map(s => `<tr>
        <td>${safeText(s.productName)}</td>
        <td>${Number(s.quantity || 0)}</td>
        <td>${money(s.total)}</td>
        <td>${safeText(s.createdAt || "")}</td>
      </tr>`)
    );
  }
}

// ==========================================
// نمایش اجناس
// ==========================================

function renderProducts() {
  const area = $("productsList");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "نام جنس", "بارکد", "قیمت فروش", "موجودی", "عملیات"],
    appData.products.map(p => `<tr>
      <td>${p.id}</td>
      <td>${safeText(p.name)}</td>
      <td>${safeText(p.barcode)}</td>
      <td>${money(p.price)}</td>
      <td>${Number(p.quantity || 0)}</td>
      <td>${addActionButton("حذف", "delete-product", p.id)}</td>
    </tr>`)
  );
}

async function submitProduct(event) {
  event.preventDefault();

  const name = $("productName").value.trim();
  const barcode = $("productBarcode").value.trim();
  const price = Number($("productPrice").value);
  const quantity = Number($("productQuantity").value);

  if (!name || !Number.isFinite(price) || price < 0 ||
      !Number.isInteger(quantity) || quantity < 0) {
    alert("معلومات جنس را درست وارد کنید.");
    return;
  }

  try {
    await addRecord("products", {
      name,
      barcode,
      price,
      quantity,
      costPrice: 0,
      minimumStock: 0,
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("جنس ثبت شد.");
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

  area.innerHTML = tableHTML(
    ["شماره", "نام مشتری", "تماس", "قرض"],
    appData.customers.map(c => `<tr>
      <td>${c.id}</td>
      <td>${safeText(c.name)}</td>
      <td>${safeText(c.phone)}</td>
      <td>${money(c.debt)}</td>
    </tr>`)
  );
}

async function submitCustomer(event) {
  event.preventDefault();

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();

  if (!name) {
    alert("نام مشتری را وارد کنید.");
    return;
  }

  try {
    await addRecord("customers", {
      name,
      phone,
      debt: 0,
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("مشتری ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// فروش - کاهش موجودی و ثبت فروش اتمی
// ==========================================

function renderSales() {
  const area = $("salesList");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "جنس", "تعداد", "قیمت واحد", "مجموع", "تاریخ"],
    appData.sales.map(s => `<tr>
      <td>${s.id}</td>
      <td>${safeText(s.productName)}</td>
      <td>${Number(s.quantity || 0)}</td>
      <td>${money(s.unitPrice)}</td>
      <td>${money(s.total)}</td>
      <td>${safeText(s.createdAt || "")}</td>
    </tr>`)
  );
}

async function submitSale(event) {
  event.preventDefault();

  const productId = Number($("saleProductId").value);
  const quantity = Number($("saleQuantity").value);

  if (!Number.isInteger(productId) || productId < 1 ||
      !Number.isInteger(quantity) || quantity < 1) {
    alert("شماره جنس و تعداد را درست وارد کنید.");
    return;
  }

  const product = appData.products.find(p => Number(p.id) === productId);

  if (!product) {
    alert("جنس پیدا نشد.");
    return;
  }

  const unitPrice = Number(product.price || 0);
  const costPrice = Number(product.costPrice || 0);
  const total = unitPrice * quantity;

  try {
    await recordSaleAtomic(productId, quantity, {
      productName: product.name,
      unitPrice,
      total,
      costTotal: costPrice * quantity,
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("فروش ثبت شد. مبلغ: " + money(total));
  } catch (error) {
    alert("فروش ثبت نشد: " + error.message);
  }
}

// ==========================================
// مصارف
// ==========================================

function renderExpenses() {
  const area = $("expensesList");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "شرح مصرف", "مبلغ", "تاریخ"],
    appData.expenses.map(e => `<tr>
      <td>${e.id}</td>
      <td>${safeText(e.name)}</td>
      <td>${money(e.amount)}</td>
      <td>${safeText(e.createdAt || "")}</td>
    </tr>`)
  );
}

async function submitExpense(event) {
  event.preventDefault();

  const name = $("expenseName").value.trim();
  const amount = Number($("expenseAmount").value);

  if (!name || !Number.isFinite(amount) || amount <= 0) {
    alert("شرح و مبلغ مصرف را درست وارد کنید.");
    return;
  }

  try {
    await addRecord("expenses", {
      name,
      amount,
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("مصرف ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// ساخت فرم‌های بخش‌های اضافی
// ==========================================

function createExtraForms() {
  if ($("categoriesList")) {
    $("categoriesList").innerHTML = `
      <form id="categoryForm">
        <input id="categoryName" placeholder="نام دسته‌بندی" required>
        <button type="submit">ثبت دسته‌بندی</button>
      </form>
      <div id="categoryTable"></div>`;
  }

  if ($("purchasesList")) {
    $("purchasesList").innerHTML = `
      <form id="purchaseForm">
        <input id="purchaseProductId" type="number" min="1" placeholder="شماره جنس" required>
        <input id="purchaseQuantity" type="number" min="1" placeholder="تعداد خرید" required>
        <input id="purchaseCost" type="number" min="0.01" step="0.01" placeholder="قیمت خرید هر واحد" required>
        <input id="purchaseSupplier" placeholder="نام عمده‌فروش">
        <input id="purchasePaid" type="number" min="0" step="0.01" placeholder="مبلغ پرداخت‌شده" required>
        <button type="submit">ثبت خرید</button>
      </form>
      <div id="purchaseTable"></div>`;
  }

  if ($("suppliersList")) {
    $("suppliersList").innerHTML = `
      <form id="supplierForm">
        <input id="supplierName" placeholder="نام عمده‌فروش" required>
        <input id="supplierPhone" placeholder="شماره تماس">
        <button type="submit">ثبت عمده‌فروش</button>
      </form>
      <div id="supplierTable"></div>`;
  }

  if ($("warehouseList")) {
    $("warehouseList").innerHTML = `
      <p>فهرست موجودی فعلی اجناس:</p>
      <div id="warehouseTable"></div>`;
  }

  if ($("capitalList")) {
    $("capitalList").innerHTML = `
      <form id="capitalForm">
        <input id="capitalDescription" placeholder="شرح دریافت یا پرداخت" required>
        <select id="capitalType">
          <option value="income">دریافت پول</option>
          <option value="expense">پرداخت پول</option>
        </select>
        <input id="capitalAmount" type="number" min="0.01" step="0.01" placeholder="مبلغ" required>
        <button type="submit">ثبت حرکت صندوق</button>
      </form>
      <div id="capitalTable"></div>`;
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
      <td>${c.id}</td>
      <td>${safeText(c.name)}</td>
    </tr>`)
  );
}

async function submitCategory(event) {
  event.preventDefault();

  const name = $("categoryName").value.trim();
  if (!name) return;

  try {
    await addRecord("categories", {
      name,
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("دسته‌بندی ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// عمده‌فروشان
// ==========================================

function renderSuppliers() {
  const area = $("supplierTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "نام", "تماس", "بدهی"],
    appData.suppliers.map(s => `<tr>
      <td>${s.id}</td>
      <td>${safeText(s.name)}</td>
      <td>${safeText(s.phone)}</td>
      <td>${money(s.debt)}</td>
    </tr>`)
  );
}

async function submitSupplier(event) {
  event.preventDefault();

  const name = $("supplierName").value.trim();
  const phone = $("supplierPhone").value.trim();

  if (!name) return;

  try {
    await addRecord("suppliers", {
      name,
      phone,
      debt: 0,
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("عمده‌فروش ثبت شد.");
  } catch (error) {
    alert("خطا: " + error.message);
  }
}

// ==========================================
// خرید یک قلم جنس
// ==========================================

function renderPurchases() {
  const area = $("purchaseTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["شماره", "جنس", "تعداد", "مجموع", "پرداخت", "باقی"],
    appData.purchases.map(p => `<tr>
      <td>${p.id}</td>
      <td>${safeText(p.productName)}</td>
      <td>${Number(p.quantity || 0)}</td>
      <td>${money(p.total)}</td>
      <td>${money(p.paid)}</td>
      <td>${money(p.debt)}</td>
    </tr>`)
  );
}

async function submitPurchase(event) {
  event.preventDefault();

  const productId = Number($("purchaseProductId").value);
  const quantity = Number($("purchaseQuantity").value);
  const cost = Number($("purchaseCost").value);
  const supplierName = $("purchaseSupplier").value.trim();
  const paid = Number($("purchasePaid").value);

  const product = appData.products.find(p => Number(p.id) === productId);

  if (!product || !Number.isInteger(quantity) || quantity < 1 ||
      !Number.isFinite(cost) || cost <= 0 ||
      !Number.isFinite(paid) || paid < 0) {
    alert("معلومات خرید را بررسی کنید.");
    return;
  }

  const total = quantity * cost;
  if (paid > total) {
    alert("مبلغ پرداخت‌شده از مجموع خرید بیشتر است.");
    return;
  }

  try {
    const newQuantity = Number(product.quantity || 0) + quantity;
    const oldQuantity = Number(product.quantity || 0);
    const oldCost = Number(product.costPrice || 0);
    const averageCost = newQuantity > 0
      ? ((oldQuantity * oldCost) + (quantity * cost)) / newQuantity
      : cost;

    await updateRecord("products", {
      ...product,
      quantity: newQuantity,
      costPrice: averageCost
    });

    await addRecord("purchases", {
      productId,
      productName: product.name,
      quantity,
      unitCost: cost,
      total,
      paid,
      debt: total - paid,
      supplierName,
      createdAt: new Date().toISOString()
    });

    await addInventoryMovement({
      productId,
      productName: product.name,
      type: "purchase",
      quantity,
      note: "خرید عمده",
      createdAt: new Date().toISOString()
    });

    event.target.reset();
    await refreshApp();
    alert("خرید ثبت شد و موجودی افزایش یافت.");
  } catch (error) {
    alert("خطا در ثبت خرید: " + error.message);
  }
}

// ==========================================
// گدام و حسابداری
// ==========================================

function renderWarehouse() {
  const area = $("warehouseTable");
  if (!area) return;

  area.innerHTML = tableHTML(
    ["جنس", "موجودی", "قیمت خرید", "ارزش تقریبی"],
    appData.products.map(p => `<tr>
      <td>${safeText(p.name)}</td>
      <td>${Number(p.quantity || 0)}</td>
      <td>${money(p.costPrice)}</td>
      <td>${money(Number(p.quantity || 0) * Number(p.costPrice || 0))}</td>
    </tr>`)
  );
}

function renderAccounting() {
  const area = $("accountingList");
  if (!area) return;

  const sales = appData.sales.reduce((s, x) => s + Number(x.total || 0), 0);
  const cost = appData.sales.reduce((s, x) => s + Number(x.costTotal || 0), 0);
  const expenses = appData.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);

  area.innerHTML = `
    <p>مجموع فروش ثبت‌شده: <strong>${money(sales)}</strong></p>
    <p>بهای تمام‌شده فروش ثبت‌شده: <strong>${money(cost)}</strong></p>
    <p>مفاد ناخالص تخمینی: <strong>${money(sales - cost)}</strong></p>
    <p>مجموع مصارف: <strong>${money(expenses)}</strong></p>
    <p>مفاد خالص تخمینی: <strong>${money(sales - cost - expenses)}</strong></p>
    <p>توجه: این گزارش فقط بر اساس معلومات ثبت‌شده فعلی است.</p>`;
}

function renderReports() {
  const area = $("reportsList");
  if (!area) return;

  area.innerHTML = `
    <button type="button" onclick="window.print()">چاپ گزارش</button>
    ${tableHTML(
      ["بخش", "تعداد ثبت"],
      [
        `<tr><td>اجناس</td><td>${appData.products.length}</td></tr>`,
        `<tr><td>فروش‌ها</td><td>${appData.sales.length}</td></tr>`,
        `<tr><td>خریدها</td><td>${appData.purchases.length}</td></tr>`,
        `<tr><td>مشتریان</td><td>${appData.customers.length}</td></tr>`,
        `<tr><td>مصارف</td><td>${appData.expenses.length}</td></tr>`
      ]
    )}`;
}

// ==========================================
// حذف جنس
// ==========================================

document.addEventListener("click", async event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  if (button.dataset.action === "delete-product") {
    const id = Number(button.dataset.id);
    const confirmed = confirm("آیا از حذف این جنس مطمئن هستید؟");
    if (!confirmed) return;

    try {
      await deleteRecord("products", id);
      await refreshApp();
      alert("جنس حذف شد.");
    } catch (error) {
      alert("خطا: " + error.message);
    }
  }
});

// ==========================================
// ثبت رویدادهای فرم
// ==========================================

function connectForm(id, handler) {
  const form = $(id);
  if (form) form.addEventListener("submit", handler);
}

function connectAllForms() {
  connectForm("productForm", submitProduct);
  connectForm("saleForm", submitSale);
  connectForm("customerForm", submitCustomer);
  connectForm("expenseForm", submitExpense);
  connectForm("categoryForm", submitCategory);
  connectForm("purchaseForm", submitPurchase);
  connectForm("supplierForm", submitSupplier);

  connectForm("capitalForm", async event => {
    event.preventDefault();

    const description = $("capitalDescription").value.trim();
    const type = $("capitalType").value;
    const amount = Number($("capitalAmount").value);

    if (!description || !Number.isFinite(amount) || amount <= 0) {
      alert("معلومات صندوق را درست وارد کنید.");
      return;
    }

    try {
      await addRecord("cashTransactions", {
        description,
        type,
        amount,
        createdAt: new Date().toISOString()
      });

      event.target.reset();
      alert("حرکت صندوق ثبت شد.");
    } catch (error) {
      alert("خطا: " + error.message);
    }
  });
}

// ==========================================
// ورود و خروج مالک
// ==========================================

function connectAuthentication() {
  const loginForm = $("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", async event => {
      event.preventDefault();

      const email = $("loginEmail").value.trim();
      const password = $("loginPassword").value;

      $("loginMessage").textContent = "در حال بررسی ورود...";

      try {
        const result = await window.firebaseAuth
          .signInWithEmailAndPassword(email, password);

        if (result.user.uid !== OWNER_UID) {
          await window.firebaseAuth.signOut();
          $("loginMessage").textContent = "این حساب اجازه ورود ندارد.";
          return;
        }

        $("loginMessage").textContent = "ورود موفقانه انجام شد.";
      } catch (error) {
        $("loginMessage").textContent =
          "ورود ناکام شد. ایمیل و رمز را بررسی کنید.";
      }
    });
  }

  window.firebaseAuth.onAuthStateChanged(async user => {
    if (user && user.uid === OWNER_UID) {
      setSystemVisibility(true);
      showPage("dashboard");

      try {
        await openDatabase();
        createExtraForms();
        connectAllForms();
        await refreshApp();
      } catch (error) {
        alert("خطا در بازکردن سیستم: " + error.message);
      }
    } else {
      setSystemVisibility(false);

      if (user) {
        await window.firebaseAuth.signOut();
      }
    }
  });
}

// ==========================================
// شروع برنامه
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  createExtraForms();
  connectAllForms();

  if (window.firebaseAuth) {
    connectAuthentication();
  } else {
    alert("اتصال Firebase برقرار نیست.");
  }
});
