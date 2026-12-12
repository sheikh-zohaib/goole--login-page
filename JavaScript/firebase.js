
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC1OO3mq1Ev0ns0oS-rQ0XPUqDQDzU1Lk4",
  authDomain: "data-base-5db50.firebaseapp.com",
  projectId: "data-base-5db50",
  storageBucket: "data-base-5db50.firebasestorage.app",
  messagingSenderId: "943643704670",
  appId: "1:943643704670:web:8091edbffaf38ef6be23cf",
  measurementId: "G-VQWRE2ZDKY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();