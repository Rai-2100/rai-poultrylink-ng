import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Firebase credentials copied from your console
const firebaseConfig = {
  apiKey: "AIzaSyAUPO0IANj9Mt2Lc9c02wl7okIe3_GKfAM",
  authDomain: "rai-poultrylink-ng.firebaseapp.com",
  projectId: "rai-poultrylink-ng",
  storageBucket: "rai-poultrylink-ng.firebasestorage.app",
  messagingSenderId: "823372317325",
  appId: "1:823372317325:web:33d592f76828c0fbf718c4",
  measurementId: "G-LQ282P7LKG"
};

// 1. Initialize Firebase App
const app = initializeApp(firebaseConfig);

// 2. Initialize Firestore Database and Export
export const db = getFirestore(app);