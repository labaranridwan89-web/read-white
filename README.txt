READWHITE AUTHENTICATION STARTER

Files:
- login.html / login.js
- register.html / register.js
- forgot-password.html / forgot-password.js
- dashboard.html / dashboard.js
- firebase-config.js / firebase.js
- styles.css

SETUP
1. In Firebase Console, open Authentication > Sign-in method and enable Email/Password.
2. In Authentication settings, add your Netlify domain under Authorized domains (for example: your-site-name.netlify.app).
3. Open firebase-config.js and replace every PASTE_* placeholder with the matching values from Firebase Console > Project settings > Your apps > SDK setup and configuration > Config.
4. Upload these files to the same folder as your site's index.html, or merge the files into your existing site. Do not overwrite your existing index.html.
5. Deploy to Netlify. These pages use JavaScript modules and must be served from a web server such as Netlify, not opened as local file:// pages.
6. Visit /register.html to create a test account. Open the verification email, then use /login.html.
7. Test /forgot-password.html and /dashboard.html.

IMPORTANT
- This is a front-end starter. It does not create administrator privileges.
- Never put Firebase Admin SDK service-account credentials or private secrets in browser files.
- Protect sensitive data with Firebase Security Rules and trusted server-side authorization. Hiding an admin page is not security.
- If verification links do not return to your site, configure Firebase Authentication email templates and authorized domains.
