
import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut, deleteUser } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById("userEmail").textContent = "Email: " + user.email;
  } else {
    window.location.replace("index.html");
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth).then(() => {
    window.location.replace("index.html");
  });
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  let user = auth.currentUser;
  let confirmDelete = confirm("Kya aap apna account delete karna chahte ho?");
  if (confirmDelete) {
    deleteUser(user).then(() => {
      alert("User delete ho gaya!");
      window.location.replace("index.html");
    }).catch((e) => {
      alert(e.message);
    });
  }
});
