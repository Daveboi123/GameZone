
import { initializeApp } from 'firebase/app';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCI6SOnxLcQF1YX9jjQV2RlvGUDEKW5HFE",
  authDomain: "mygoals-8f7f0.firebaseapp.com",
  projectId: "mygoals-8f7f0",
  storageBucket: "mygoals-8f7f0.firebasestorage.app",
  messagingSenderId: "911387013504",
  appId: "1:911387013504:web:c5a0cfb107fb3678b51165",
  measurementId: "G-M36E2M2ZZG"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)