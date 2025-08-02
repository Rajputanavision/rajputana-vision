// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBAeM8lffkOijgYDMssQ7VxZhX3lqgc5K0",
  authDomain: "rajputanavision.firebaseapp.com",
  projectId: "rajputanavision",
  storageBucket: "rajputanavision.appspot.com",
  messagingSenderId: "566794958661",
  appId: "1:566794958661:web:7a3f1df20c87311f04b02c",
  measurementId: "G-VSXFWLC990"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);