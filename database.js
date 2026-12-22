
// ==========================================
// سیستم مدیریت سوپرمارکیت بلال
// اتصال و مدیریت دیتابیس Firebase Firestore
// ==========================================

const DATABASE_ALLOWED_UIDS = [
  "uhCE2eQzK9NmOKCeNKRrVyq1pla2",
  "UID_ایمیل_دوم_را_اینجا_بگذارید",
  "UID_ایمیل_سوم_را_اینجا_بگذارید"
];


const DATABASE_TABLES = [
  "products",
  "categories",
  "purchases",
  "sales",
  "inventory",
  "customers",
  "suppliers",
  "users",
  "expenses",
  "cashTransactions",
  "returns",
  "payroll",
  "activityLogs",
  "settings"
];

// بررسی دسترسی مالک
function checkDatabaseOwner() {
  const user = window.firebaseAuth?.currentUser;

  if (!user || !DATABASE_ALLOWED_UIDS.includes(user.uid)) {
    throw new Error("دسترسی غیرمجاز به دیتابیس.");
  }


  if (!window.firebaseDB) {
    throw new Error("اتصال Firebase برقرار نیست.");
  }

  return user;
}

// بررسی نام بخش دیتابیس
function checkDatabaseTable(table) {
  if (!DATABASE_TABLES.includes(table)) {
    throw new Error("نام بخش دیتابیس معتبر نیست: " + table);
  }
}

// بررسی معلومات ورودی
function checkRecordData(data) {
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data)
  ) {
    throw new Error("معلومات واردشده معتبر نیست.");
  }
}

// آماده‌سازی دیتابیس
async function openDatabase() {
  if (!window.firebaseDB || !window.firebaseAuth) {
    throw new Error("Firebase هنوز بارگذاری نشده است.");
  }

  checkDatabaseOwner();
  return true;
}

// ساخت شماره خودکار برای ثبت
async function addRecord(table, data) {
  checkDatabaseTable(table);
  checkRecordData(data);
  checkDatabaseOwner();

  const firestore = window.firebaseDB;
  const counterRef = firestore
    .collection("systemCounters")
    .doc(table);

  let newId = 0;

  await firestore.runTransaction(async transaction => {
    const counterDoc = await transaction.get(counterRef);

    const currentId = counterDoc.exists
      ? Number(counterDoc.data().lastId || 0)
      : 0;

    newId = currentId + 1;

    const recordRef = firestore
      .collection(table)
      .doc(String(newId));

    transaction.set(counterRef, {
      lastId: newId
    });

    transaction.set(recordRef, {
      ...data,
      id: newId
    });
  });

  return newId;
}

// خواندن تمام معلومات یک بخش
async function getAllRecords(table) {
  checkDatabaseTable(table);

  const user = window.firebaseAuth?.currentUser;

  if (!user) {
    return [];
  }

  checkDatabaseOwner();

  const snapshot = await window.firebaseDB
    .collection(table)
    .get();

  const records = snapshot.docs.map(doc => doc.data());

  records.sort((a, b) => Number(a.id) - Number(b.id));

  return records;
}

// خواندن یک سند با شماره
async function getRecord(table, id) {
  checkDatabaseTable(table);
  checkDatabaseOwner();

  const snapshot = await window.firebaseDB
    .collection(table)
    .doc(String(id))
    .get();

  if (!snapshot.exists) {
    return null;
  }

  return snapshot.data();
}

// اصلاح معلومات بدون حذف فیلدهای دیگر
async function updateRecord(table, data) {
  checkDatabaseTable(table);
  checkRecordData(data);
  checkDatabaseOwner();

  if (data.id === undefined || data.id === null) {
    throw new Error("شماره معلومات برای اصلاح موجود نیست.");
  }

  await window.firebaseDB
    .collection(table)
    .doc(String(data.id))
    .set(data, { merge: true });

  return data.id;
}

// حذف معلومات
async function deleteRecord(table, id) {
  checkDatabaseTable(table);
  checkDatabaseOwner();

  await window.firebaseDB
    .collection(table)
    .doc(String(id))
    .delete();

  return true;
}

// ==========================================
// ثبت فروش و کاهش موجودی در یک تراکنش
// ==========================================

async function recordSaleAtomic(productId, quantity, saleData) {
  checkDatabaseOwner();
  checkRecordData(saleData);

  const id = Number(productId);
  const qty = Number(quantity);

  if (!Number.isInteger(id) || id < 1) {
    throw new Error("شماره جنس معتبر نیست.");
  }

  if (!Number.isInteger(qty) || qty < 1) {
    throw new Error("تعداد فروش معتبر نیست.");
  }

  const firestore = window.firebaseDB;

  const productRef = firestore
    .collection("products")
    .doc(String(id));

  const counterRef = firestore
    .collection("systemCounters")
    .doc("sales");

  let newSaleId = 0;

  await firestore.runTransaction(async transaction => {
    const productDoc = await transaction.get(productRef);
    const counterDoc = await transaction.get(counterRef);

    if (!productDoc.exists) {
      throw new Error("جنس مورد نظر پیدا نشد.");
    }

    const product = productDoc.data();
    const currentQuantity = Number(product.quantity || 0);

    if (currentQuantity < qty) {
      throw new Error("موجودی جنس کافی نیست.");
    }

    const currentId = counterDoc.exists
      ? Number(counterDoc.data().lastId || 0)
      : 0;

    newSaleId = currentId + 1;

    const saleRef = firestore
      .collection("sales")
      .doc(String(newSaleId));

    transaction.update(productRef, {
      quantity: currentQuantity - qty
    });

    transaction.set(counterRef, {
      lastId: newSaleId
    });

    transaction.set(saleRef, {
      ...saleData,
      id: newSaleId,
      productId: id,
      quantity: qty
    });
  });

  return newSaleId;
}

// ==========================================
// ثبت حرکت موجودی گدام
// ==========================================

async function addInventoryMovement(data) {
  checkDatabaseOwner();
  checkRecordData(data);

  const allowedTypes = [
    "purchase",
    "sale",
    "return",
    "damage",
    "adjustment",
    "transfer"
  ];

  if (!allowedTypes.includes(data.type)) {
    throw new Error("نوع حرکت گدام معتبر نیست.");
  }

  if (!Number.isFinite(Number(data.quantity)) ||
      Number(data.quantity) <= 0) {
    throw new Error("تعداد حرکت گدام باید بیشتر از صفر باشد.");
  }

  return await addRecord("inventory", {
    ...data,
    createdAt: data.createdAt || new Date().toISOString()
  });
}

// ==========================================
// بررسی اتصال دیتابیس
// ==========================================

async function testDatabaseConnection() {
  checkDatabaseOwner();

  await window.firebaseDB
    .collection("systemCounters")
    .limit(1)
    .get();

  return true;
}

console.log("Belal SuperMarket Database Ready");
