import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA8NGDI19_QJmzrnvaeTE2NEg1n5RIcmRg",
  authDomain: "sabotage-chef.firebaseapp.com",
  projectId: "sabotage-chef",
  storageBucket: "sabotage-chef.firebasestorage.app",
  messagingSenderId: "822691792168",
  appId: "1:822691792168:web:1f37c6e19ca9f5faae7c1d"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);