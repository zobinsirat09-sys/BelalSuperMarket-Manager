// ==========================================
// سوپرمارکیت بلال - سیستم مدیریت اصلی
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
    "'": "&#039;"
  })[c]);
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  if ($(id)) $(id).classList.add("active");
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
        <thead>
          <tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>
        </thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>`;
}

function actionButton(label, action, id) {
  return `<button type="button"
    data-action="${action}" data-id="${id}">${label}</button>`;
}

function numberValue(id) {
  return Number($(id)?.value || 0);
}

// ==========================================
// بارگذاری دیتابیس
// ==========================================

async function refreshApp() {
  if (!window.firebaseAuth?.currentUser ||
      window.firebaseAuth.currentUser.uid !== OWNER_UID) return;

  const tables = [
    "products",
    "customers",
    "sales",
    "expenses",
    "categories",
    "purchases",
    "suppliers",
    "inventory",
    "cashTransactions"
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
    (s, p) => s +
      Number(p.quantity || 0) * Number(p.costPrice || 0), 0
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
    (s, x) => s +
      Number(x.total || 0) -
      Number(x.costTotal || 0), 0
  ) - expensesAll;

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
    netProfit: money(profit)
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
// اجناس
// ==========================================

function renderProducts() {
  const area = $("productsList");
  if (!area) return;

  area.innerHTML = tableHTML(
    [
      "شماره", "نام جنس", "بارکد", "برند",
      "دسته", "واحد", "قیمت خرید", "قیمت فروش",
      "موجودی", "حداقل موجودی", "انقضا", "محل", "عملیات"
    ],
    appData.products.map(p => `<tr>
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
      <td>${actionButton("حذف", "delete-product", p.id)}</td>
    </tr>`)
  );
}

async function submitProduct(event) {
  event.preventDefault();

  const name = $("productName").value.trim();
  const barcode = $("productBarcode").value.trim();
  const brand = $("productBrand").value.trim();
  const categoryId = $("productCategory").value;
  const category = appData.categories.find(
    c => String(c.id) === String(categoryId)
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
    alert("معلومات جنس را درست وارد کنید.");
    return;
  }

  if (barcode && appData.products.some(p => p.barcode === barcode)) {
    alert("این بارکد قبلاً ثبت شده است.");
    return;
  }

  try {
    await addRecord("products", {
      name,
      barcode,
      brand,
      categoryId: category ? category.id : null,
      categoryName: category ? category.name : "",
      unit,
      costPrice,
      price,
      quantity,
      minimumStock,
      expiry,
      location,
      createdAt: nowISO()
    });

    if (quantity > 0) {
      await addInventoryMovement({
        productName: name,
        productId: 0,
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
