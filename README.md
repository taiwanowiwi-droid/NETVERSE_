# NETVERSE — Vercel deployment package

## Status
Frontend source is separated into HTML, CSS, and JavaScript files. The Firebase project has **not** been created yet, so Firebase sync, admin authentication, Firestore, and Storage will remain inactive until configuration is added. The site can be uploaded to GitHub and deployed as a static Vercel site for preview.

## Folder structure
- `index.html` — website markup
- `css/style.css` — styles and interaction animations
- `js/app.js` — website interactions and pages
- `js/firebase.js` — Firebase SDK integration
- `js/firebase-config.js` — blank Firebase web config to fill after project creation
- `js/pdf-config.js` — PDF.js worker configuration
- `js/tailwind-config.js` — Tailwind theme
- `firestore.rules` and `storage.rules` — starter security rules

## Before Firebase features can work
1. Create a Firebase project at https://console.firebase.google.com/ .
2. Register a Web App in Project settings and copy its Firebase web config.
3. Paste the values into `js/firebase-config.js`. This web config is not a service-account private key.
4. Enable Email/Password and Anonymous sign-in in Authentication if the app's guest-session flow uses anonymous auth.
5. Create Firestore Database and Storage.
6. Replace `REPLACE_WITH_ADMIN_UID` in both rules files with the UID of the intended admin account, then publish the rules. Do not publish permissive rules.
7. Enable Cloud Storage billing if Firebase requires the Blaze plan for your bucket. Check current Firebase pricing before uploading many/large PDFs.
8. Test admin login, guest read access, upload, PDF preview, and cross-device synchronization.

## Deploy to GitHub + Vercel
1. Extract this ZIP.
2. Upload the **contents** of this folder to the root of a GitHub repository (so `index.html` is at repository root).
3. In Vercel, choose **Add New → Project**, import the repository.
4. For a plain static site, leave Framework Preset as Other; no build command is needed and output directory can be `.`.
5. Deploy.

## Important notes
- A successful Vercel deployment does not automatically create/configure Firebase.
- The app's public Firebase web config can be present in frontend code; protect data with Firestore and Storage Security Rules. Never put service-account private keys in frontend files or GitHub.
- PDF.js cannot bypass CORS or source-server restrictions for third-party PDF URLs. Upload permitted PDFs to Firebase Storage or use a source that allows cross-origin access.
- Review all features on the deployed domain before sharing publicly.
