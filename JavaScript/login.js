import { auth, googleProvider } from "./firebase.js";
import { signInWithEmailAndPassword, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

document.getElementById("loginBtn").addEventListener("click", async () => {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.replace("dashboard.html");
  } catch (e) {
    document.getElementById("error").textContent = e.message;
  }
});

document.getElementById("googleBtn").addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    window.location.replace("dashboard.html");
  } catch (e) {
    document.getElementById("error").textContent = e.message;
  }
});
