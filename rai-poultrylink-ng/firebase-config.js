// ============================================
// FIREBASE CONFIG — put YOUR project keys here
// ============================================
// 1. Go to https://console.firebase.google.com
// 2. Create a project (free tier is fine)
// 3. Click the "</>" (web app) icon to register a web app
// 4. Copy the config object Firebase gives you and paste the values below
// 5. In the Firebase console, enable "Firestore Database" (start in test mode
//    to begin, then tighten security rules later — see README)
//
// Full step-by-step instructions are in README.md

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
