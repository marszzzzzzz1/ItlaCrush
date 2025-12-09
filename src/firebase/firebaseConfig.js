import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCK5KB6oPbCAjr32NOCHG0IDQ__QNMdlBQ",
  authDomain: "itlacrush.firebaseapp.com",
  projectId: "itlacrush",
  storageBucket: "itlacrush.firebasestorage.app",
  messagingSenderId: "579044779608",
  appId: "1:579044779608:web:cd1aaa84f0b31dfc40cc2d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);