// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0QiuzGx2paVe-50l_mLRN_T1czPlTbBA",
  authDomain: "s3bog-cdcd2.firebaseapp.com",
  projectId: "s3bog-cdcd2",
  storageBucket: "s3bog-cdcd2.appspot.com",   // <-- FIXED
  messagingSenderId: "1095997584158",
  appId: "1:1095997584158:web:d04ac5d1955b710b468f0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth so login/register can use it
export const auth = getAuth(app);
export default app;
