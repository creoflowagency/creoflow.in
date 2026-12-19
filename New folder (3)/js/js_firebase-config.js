// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBhxIrqkJ2FTvsitOtIY7cK2iXp4SggIFw",
  authDomain: "creoflow-e11bf.firebaseapp.com",
  databaseURL: "https://creoflow-e11bf-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "creoflow-e11bf",
  storageBucket: "creoflow-e11bf.firebasestorage.app",
  messagingSenderId: "675292468642",
  appId: "1:675292468642:web:66c21da12c3a56418c0efb",
  measurementId: "G-P9NHN6DTWF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);