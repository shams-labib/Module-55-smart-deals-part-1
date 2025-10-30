// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDq8Z4x7LdWoz9Mo9Dr_6K49fatHI5zWMQ",
  authDomain: "smart-deals-59eaf.firebaseapp.com",
  projectId: "smart-deals-59eaf",
  storageBucket: "smart-deals-59eaf.firebasestorage.app",
  messagingSenderId: "92129071805",
  appId: "1:92129071805:web:0df67c22cc0ce16e709dd4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);