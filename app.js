
// Belal SuperMarket Manager

// نمایش بخش‌های سیستم
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);
  if (selectedPage) {
    selectedPage.classList.add("active");
  }
}

// جلوگیری از نمایش کودهای HTML واردشده توسط کاربر
function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// نمایش ارقام
function money(value) {
  return Number(value || 0).toLocaleString("en-US");
}

// بارگذاری معلومات داشبورد و فهرست‌ها
async function refreshApp() {
  try {
    const products = await getAllRecords("products");
    const customers = await getAllRecords("customers");
    const sales = await getAllRecords("sales");
    const expenses = await getAllRecords("expenses");

    document.getElementById("productCount").textContent = products.length;
    document.getElementById("customerCount").textContent = customers.length;
    document.getElementById("salesCount").textContent = sales.length;

    renderProducts(products);
    renderCustomers(customers);
    renderSales(sales);
    renderExpenses(expenses);
  } catch (error) {
    alert("خطا در خواندن معلومات: " + error.message);
  }
}

// نمایش اجناس
function renderProducts(products) {
  const area = document.getElementById("productsList");

  if (!products.length) {
    area.innerHTML = "<p>هنوز هیچ جنسی ثبت نشده است.</p>";
    return;
  }

  area.innerHTML = `
    <table>
      <tr>
        <th>شماره</th>
        <th>نام جنس</th>
        <th>بارکد</th>
        <th>قیمت</th>
        <th>موجودی</th>
      </tr>
      ${products.map(p => `
        <tr>
          <td>${p.id}</td>
          <td>${safeText(p.name)}</td>
          <td>${safeText(p.barcode)}</td>
          <td>${money(p.price)}</td>
          <td>${money(p.quantity)}</td>
        </tr>
      `).join("")}
    </table>
  `;
}

// ثبت جنس جدید
document.getElementById("productForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const barcode = document.getElementById("productBarcode").value.trim();
  const price = Number(document.getElementById("productPrice").value);
  const quantity = Number(document.getElementById("productQuantity").value);

  if (!name || !Number.isFinite(price) || price < 0 ||
      !Number.isInteger(quantity) || quantity < 0) {
    alert("لطفاً معلومات جنس را درست وارد کنید.");
    return;
  }

  try {
    await addRecord("products", {
      name,
      barcode,
      price,
      quantity,
      createdAt: new Date().toISOString()
    });

    this.reset();
    alert("جنس موفقانه ثبت شد.");
    await refreshApp();
  } catch (error) {
    alert("ثبت جنس ناکام شد: " + error.message);
  }
});

// نمایش مشتریان
function renderCustomers(customers) {
  const area = document.getElementById("customersList");

  if (!customers.length) {
    area.innerHTML = "<p>هنوز مشتری ثبت نشده است.</p>";
    return;
  }

  area.innerHTML = `
    <table>
      <tr><th>شماره</th><th>نام مشتری</th><th>شماره تماس</th></tr>
      ${customers.map(c => `
        <tr>
          <td>${c.id}</td>
          <td>${safeText(c.name)}</td>
          <td>${safeText(c.phone)}</td>
        </tr>
      `).join("")}
    </table>
  `;
}

// ثبت مشتری
document.getElementById("customerForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();

  if (!name) {
    alert("نام مشتری را وارد کنید.");
    return;
  }

  try {
    await addRecord("customers", {
      name,
      phone,
      createdAt: new Date().toISOString()
    });

    this.reset();
    alert("مشتری ثبت شد.");
    await refreshApp();
  } catch (error) {
    alert("ثبت مشتری ناکام شد: " + error.message);
  }
});

// ثبت فروش و کاهش موجودی جنس
document.getElementById("saleForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const productId = Number(document.getElementById("saleProductId").value);
  const quantity = Number(document.getElementById("saleQuantity").value);

  if (!Number.isInteger(productId) || productId < 1 ||
      !Number.isInteger(quantity) || quantity < 1) {
    alert("شماره جنس و تعداد فروش را درست وارد کنید.");
    return;
  }

  try {
    const products = await getAllRecords("products");
    const product = products.find(p => p.id === productId);

    if (!product) {
      alert("جنس با این شماره پیدا نشد.");
      return;
    }

    if (product.quantity < quantity) {
      alert("موجودی جنس کافی نیست.");
      return;
    }

    const total = product.price * quantity;

    await updateRecord("products", {
      ...product,
      quantity: product.quantity - quantity
    });

    await addRecord("sales", {
      productId,
      productName: product.name,
      quantity,
      unitPrice: product.price,
      total,
      createdAt: new Date().toISOString()
    });

    this.reset();
    alert("فروش موفقانه ثبت شد. مبلغ فروش: " + money(total));
    await refreshApp();
  } catch (error) {
    alert("ثبت فروش ناکام شد: " + error.message);
  }
});

// نمایش فروش‌ها
function renderSales(sales) {
  const area = document.getElementById("salesList");

  if (!sales.length) {
    area.innerHTML = "<p>هنوز فروشی ثبت نشده است.</p>";
    return;
  }

  area.innerHTML = `
    <table>
      <tr>
        <th>جنس</th><th>تعداد</th><th>قیمت واحد</th>
        <th>مجموع</th><th>تاریخ</th>
      </tr>
      ${sales.map(s => `
        <tr>
          <td>${safeText(s.productName)}</td>
          <td>${money(s.quantity)}</td>
          <td>${money(s.unitPrice)}</td>
          <td>${money(s.total)}</td>
          <td>${safeText(new Date(s.createdAt).toLocaleDateString("fa-AF"))}</td>
        </tr>
      `).join("")}
    </table>
  `;
}

// ثبت مصارف
document.getElementById("expenseForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const name = document.getElementById("expenseName").value.trim();
  const amount = Number(document.getElementById("expenseAmount").value);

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

    this.reset();
    alert("مصرف ثبت شد.");
    await refreshApp();
  } catch (error) {
    alert("ثبت مصرف ناکام شد: " + error.message);
  }
});

// نمایش مصارف
function renderExpenses(expenses) {
  const area = document.getElementById("expensesList");

  if (!expenses.length) {
    area.innerHTML = "<p>هنوز مصرفی ثبت نشده است.</p>";
    return;
  }

  area.innerHTML = `
    <table>
      <tr><th>شرح مصرف</th><th>مبلغ</th><th>تاریخ</th></tr>
      ${expenses.map(e => `
        <tr>
          <td>${safeText(e.name)}</td>
          <td>${money(e.amount)}</td>
          <td>${safeText(new Date(e.createdAt).toLocaleDateString("fa-AF"))}</td>
        </tr>
      `).join("")}
    </table>
  `;
}

// شروع سیستم
document.addEventListener("DOMContentLoaded", async function() {
  try {
    await openDatabase();
    await refreshApp();
  } catch (error) {
    alert("سیستم دیتابیس باز نشد: " + error.message);
  }
});

// ورود و خروج مالک با Firebase Authentication

const OWNER_UID = "uhCE2eQzK9NmOKCeNKRrVyq1pla2";

const loginSection = document.getElementById("loginSection");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

function setSystemVisibility(isLoggedIn) {
  document.querySelector(".header").style.display =
    isLoggedIn ? "" : "none";

  document.querySelector(".menu").style.display =
    isLoggedIn ? "" : "none";

  document.querySelector(".container").style.display =
    isLoggedIn ? "" : "none";

  document.querySelector("footer").style.display =
    isLoggedIn ? "" : "none";

  loginSection.style.display =
    isLoggedIn ? "none" : "block";
}

loginForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  loginMessage.textContent = "در حال بررسی معلومات ورود...";

  try {
    const result = await window.firebaseAuth
      .signInWithEmailAndPassword(email, password);

    if (result.user.uid !== OWNER_UID) {
      await window.firebaseAuth.signOut();
      loginMessage.textContent = "این حساب اجازه ورود مالک را ندارد.";
      return;
    }

    loginMessage.textContent = "ورود موفقانه انجام شد.";
  } catch (error) {
    loginMessage.textContent =
      "ورود ناکام شد. ایمیل و رمز عبور را بررسی کنید.";
  }
});

// بررسی وضعیت ورود کاربر
window.firebaseAuth.onAuthStateChanged(async function(user) {
  if (user && user.uid === OWNER_UID) {
    setSystemVisibility(true);
    showPage("dashboard");

    try {
      await openDatabase();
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

