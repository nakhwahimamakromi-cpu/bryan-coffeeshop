// ========== FIREBASE CONFIG ==========
// Jangan ubah file ini kecuali perlu ganti project Firebase
const firebaseConfig = {
    apiKey: "AIzaSyBMmd5Yr1HeUizeq58C6EI26nH3rAHZJ-8",
    authDomain: "coffeeshop-nkwh.firebaseapp.com",
    databaseURL: "https://coffeeshop-nkwh-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "coffeeshop-nkwh",
    storageBucket: "coffeeshop-nkwh.firebasestorage.app",
    messagingSenderId: "1073440793976",
    appId: "1:1073440793976:web:4de31fc183f620d340148d",
    measurementId: "G-4RRTQNJKSJ"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
