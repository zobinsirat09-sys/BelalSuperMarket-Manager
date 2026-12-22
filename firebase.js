
const firebaseConfig = {
  apiKey: "AIzaSyCHPQ0D9j2ZOsduNTy4kOqYn2F4JSH5JQc",
  authDomain: "belal-super-market.firebaseapp.com",
  projectId: "belal-super-market",
  storageBucket: "belal-super-market.firebasestorage.app",
  messagingSenderId: "356844275594",
  appId: "1:356844275594:web:a865821b59b6e070b5aa73",
  measurementId: "G-CSWZZ0P2JP"
};

// اتصال به Firebase
firebase.initializeApp(firebaseConfig);

// اتصال به احراز هویت
const auth = firebase.auth();

// اتصال به دیتابیس آنلاین
const firestore = firebase.firestore();

// دسترسی عمومی برای فایل‌های سیستم
window.firebaseAuth = auth;
window.firebaseDB = firestore;

console.log("Firebase connected successfully");
