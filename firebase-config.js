// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getDatabase, ref, push, get, onValue } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";
  const firebaseConfig = {
    apiKey: "AIzaSyASjKsVhQNGbk_sEdCoOMFott5K8zpEuys",
    authDomain: "student-teacher-appointm-248a4.firebaseapp.com",
    databaseURL: "https://student-teacher-appointm-248a4-default-rtdb.firebaseio.com",
    projectId: "student-teacher-appointm-248a4",
    storageBucket: "student-teacher-appointm-248a4.firebasestorage.app",
    messagingSenderId: "930599499854",
    appId: "1:930599499854:web:fbcf8476f731aa0491eb1f"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, get, onValue };