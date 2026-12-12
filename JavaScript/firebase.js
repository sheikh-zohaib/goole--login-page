import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "APNA_API_KEY_YAHAN_DALO",
  authDomain: "APNA_PROJECT_ID.firebaseapp.com",
  projectId: "APNA_PROJECT_ID",
  storageBucket: "APNA_PROJECT_ID.appspot.com",
  messagingSenderId: "APNA_SENDER_ID",
  appId: "APNA_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
