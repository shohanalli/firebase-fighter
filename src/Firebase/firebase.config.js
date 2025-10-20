// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAsU_tzUYwmA73j2Ss0rWOOuKjIHVgrFoU",
  authDomain: "fir-fighter-me-a79a1.firebaseapp.com",
  projectId: "fir-fighter-me-a79a1",
  storageBucket: "fir-fighter-me-a79a1.firebasestorage.app",
  messagingSenderId: "1063803264701",
  appId: "1:1063803264701:web:86ea8e09fa5dcc383c61d4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);