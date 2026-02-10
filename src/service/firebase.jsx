// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBg0ijt3BAEatoF_YennYg_6H3SMRfmkjU",
  authDomain: "relojes-online-73110.firebaseapp.com",
  projectId: "relojes-online-73110",
  storageBucket: "relojes-online-73110.firebasestorage.app",
  messagingSenderId: "681631839304",
  appId: "1:681631839304:web:2cdd0e8f10e57b2ace947d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
