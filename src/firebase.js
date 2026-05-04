// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyCe3C-Iq2AMwF_qtdELO4VkzJjeyDQ95JE",
  authDomain: "hospital-crm-9f866.firebaseapp.com",
  projectId: "hospital-crm-9f866",
  storageBucket: "hospital-crm-9f866.firebasestorage.app",
  messagingSenderId: "1064603171324",
  appId: "1:1064603171324:web:acf85f7114f97489f5da79",
  measurementId: "G-XP0TRQ1DXB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);