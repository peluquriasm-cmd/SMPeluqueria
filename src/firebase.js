import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCHCd1_YfIgvuVbxTe3B4yFKaV79sHGw2o",
  authDomain: "smpeluqueria-d2e5d.firebaseapp.com",
  databaseURL: "https://smpeluqueria-d2e5d-default-rtdb.firebaseio.com",
  projectId: "smpeluqueria-d2e5d",
  storageBucket: "smpeluqueria-d2e5d.firebasestorage.app",
  messagingSenderId: "659709353381",
  appId: "1:659709353381:web:3f954d8a056218da0c5c4c",
  measurementId: "G-DEGTP3T330"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);
