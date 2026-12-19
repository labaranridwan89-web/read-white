import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const form=document.querySelector("#loginForm"), msg=document.querySelector("#message"), btn=document.querySelector("#submitBtn");
function show(text,error=false){msg.textContent=text;msg.className="message "+(error?"error":"success");}
onAuthStateChanged(auth, async user=>{if(user){if(user.emailVerified){location.href="dashboard.html";}else{await signOut(auth);show("Please verify your email before logging in. Check your inbox or spam folder.",true);}}});
form.addEventListener("submit",async e=>{e.preventDefault();btn.disabled=true;btn.textContent="Signing in…";try{const credential=await signInWithEmailAndPassword(auth,form.email.value.trim(),form.password.value);if(!credential.user.emailVerified){await signOut(auth);show("Your email is not verified yet. Open the verification link sent to your inbox.",true);return;}location.href="dashboard.html";}catch(err){show("Unable to log in. Check your email and password, then try again.",true);}finally{btn.disabled=false;btn.textContent="Log in";}});
