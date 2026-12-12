
import { auth, googleProvider } from "./firebase.js";
import { signInWithEmailAndPassword, signInWithPopup, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.replace("dashboard.html");
  }
});

document.getElementById("loginBtn").addEventListener("click", () => {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.replace("dashboard.html");
    })
    .catch((e) => {
      document.getElementById("error").textContent = e.message;
    });
});

document.getElementById("googleBtn").addEventListener("click", () => {
  signInWithPopup(auth, googleProvider)
    .then(() => {
      window.location.replace("dashboard.html");
    })
    .catch((e) => {
      document.getElementById("error").textContent = e.message;
    });
});
