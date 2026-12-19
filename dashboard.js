import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const msg=document.querySelector("#message"),email=document.querySelector("#userEmail"),btn=document.querySelector("#logoutBtn");
onAuthStateChanged(auth,async user=>{if(!user){location.replace("login.html");return;}if(!user.emailVerified){await signOut(auth);location.replace("login.html");return;}msg.textContent=`Welcome${user.displayName?", "+user.displayName:""}! Your email is verified.`;msg.className="message success";email.textContent=user.email;btn.classList.remove("hidden");});
btn.addEventListener("click",async()=>{await signOut(auth);location.href="login.html";});
