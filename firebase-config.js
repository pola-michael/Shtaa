// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7DD5KglbqeCoHh22RBXyE6byi4u-2d7Q",
  authDomain: "shtaa-7266d.firebaseapp.com",
  databaseURL: "https://shtaa-7266d-default-rtdb.firebaseio.com",
  projectId: "shtaa-7266d",
  storageBucket: "shtaa-7266d.firebasestorage.app",
  messagingSenderId: "353189102201",
  appId: "1:353189102201:web:3861adf7fd0a6b2e6e8aa8",
  measurementId: "G-RGKZBNBLBL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
