const firebaseConfig = {
  apiKey: "AIzaSyCHPQ0D9j2ZOsduNTy4kOqYn2F4JSH5JQc",
  authDomain: "firebaseapp.com",
  projectId: "belal-super-market",
  storageBucket: "belal-super-market.firebasestorage.app",
  messagingSenderId: "356844275594",
  appId: "1:356844275594:web:a865821b59b6e070b5aa73",
  measurementId: "G-CSWZZ0P2JP"
};

// اتصال به Firebase
firebase.initializeApp(firebaseConfig);

// اتصال به احراز هویت و دیتابیس
const auth = firebase.auth();
const firestore = firebase.firestore();

// فعال‌سازی ذخیره آفلاین برای جلوگیری از توقف کار هنگام قطع اینترنت
firestore.enablePersistence({ synchronizeTabs: true }).catch(err => {
  console.warn("Offline persistence note:", err.code);
});

// دسترسی عمومی برای فایل‌های سیستم
window.firebaseAuth = auth;
window.firebaseDB = firestore;

console.log("Firebase connected successfully");
