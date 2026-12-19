import { auth } from "./firebase.js";
import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const form=document.querySelector("#resetForm"),msg=document.querySelector("#message");
form.addEventListener("submit",async e=>{e.preventDefault();try{await sendPasswordResetEmail(auth,form.email.value.trim());msg.textContent="If an account exists for that email, a password reset link has been sent.";msg.className="message success";}catch(err){msg.textContent="Unable to send the reset email. Check the address and try again.";msg.className="message error";}});
