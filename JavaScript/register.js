import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

document.getElementById("registerBtn").addEventListener("click", async () => {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Account ban gaya! Ab Login karo");
    window.location.replace("index.html");
  } catch (e) {
    document.getElementById("error").textContent = e.message;
  }
});
