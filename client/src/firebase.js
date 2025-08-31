// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "realestate-77712.firebaseapp.com",
  projectId: "realestate-77712",
  storageBucket: "realestate-77712.firebasestorage.app",
  messagingSenderId: "710487978388",
  appId: "1:710487978388:web:62658c2ed5766d96861f81"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
