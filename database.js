
// Belal SuperMarket - Firebase Firestore Database

const DATABASE_OWNER_UID = "uhCE2eQzK9NmOKCeNKRrVyq1pla2";

const DATABASE_TABLES = [
  "products",
  "categories",
  "purchases",
  "sales",
  "inventory",
  "customers",
  "suppliers",
  "users",
  "expenses"
];

// بررسی دسترسی مالک
function checkDatabaseOwner() {
  const user = window.firebaseAuth?.currentUser;

  if (!user || user.uid !== DATABASE_OWNER_UID) {
    throw new Error("دسترسی غیرمجاز به دیتابیس.");
  }

  if (!window.firebaseDB) {
    throw new Error("اتصال Firebase برقرار نیست.");
  }

  return user;
}

// بررسی نام جدول
function checkDatabaseTable(table) {
  if (!DATABASE_TABLES.includes(table)) {
    throw new Error("نام بخش دیتابیس معتبر نیست.");
  }
}

// آماده‌سازی دیتابیس
async function openDatabase() {
  if (!window.firebaseDB) {
    throw new Error("Firebase هنوز بارگذاری نشده است.");
  }

  return true;
}

// ثبت معلومات جدید
async function addRecord(table, data) {
  checkDatabaseTable(table);
  checkDatabaseOwner();

  const firestore = window.firebaseDB;
  const counterRef = firestore.collection("systemCounters").doc(table);

  let newId = 0;

  await firestore.runTransaction(async (transaction) => {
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

// خواندن تمام معلومات
async function getAllRecords(table) {
  checkDatabaseTable(table);

  const user = window.firebaseAuth?.currentUser;

  // پیش از ورود، اطلاعاتی خوانده نمی‌شود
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

// اصلاح معلومات
async function updateRecord(table, data) {
  checkDatabaseTable(table);
  checkDatabaseOwner();

  if (data.id === undefined || data.id === null) {
    throw new Error("شماره معلومات برای اصلاح موجود نیست.");
  }

  await window.firebaseDB
    .collection(table)
    .doc(String(data.id))
    .set(data);

  return data.id;
}

console.log("Belal SuperMarket Firestore Database Ready");
