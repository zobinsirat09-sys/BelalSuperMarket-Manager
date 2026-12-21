
const DB_NAME = "BelalSuperMarketDB";
const DB_VERSION = 1;

let db;

const tables = [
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

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      tables.forEach((table) => {
        if (!database.objectStoreNames.contains(table)) {
          database.createObjectStore(table, {
            keyPath: "id",
            autoIncrement: true
          });
        }
      });
    };

    request.onsuccess = (event) => {
      db = event.target.result;
      console.log("Database opened successfully");
      resolve(db);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

async function addRecord(table, data) {
  const database = db || await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(table, "readwrite");
    const request = transaction.objectStore(table).add(data);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAllRecords(table) {
  const database = db || await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(table, "readonly");
    const request = transaction.objectStore(table).getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function deleteRecord(table, id) {
  const database = db || await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(table, "readwrite");
    const request = transaction.objectStore(table).delete(id);

    request.onsuccess = () => resolve(true);
    request.onerror = () => reject(request.error);
  });
}

async function updateRecord(table, data) {
  const database = db || await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(table, "readwrite");
    const request = transaction.objectStore(table).put(data);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

