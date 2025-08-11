import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuration Firebase de Nathan
const firebaseConfig = {
  apiKey: "AIzaSyCwsurrmVQXALLC603w--ndbSAA4qQPmHU",
  authDomain: "baby-tracker-nathan.firebaseapp.com",
  projectId: "baby-tracker-nathan",
  storageBucket: "baby-tracker-nathan.firebasestorage.app",
  messagingSenderId: "914295187389",
  appId: "1:914295187389:web:ebc1735b3781bcbbb594d4"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Initialiser Firestore
export const db = getFirestore(app);

// Initialiser Auth (pour plus tard)
export const auth = getAuth(app);

export default app;
