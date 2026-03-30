import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCVcYe8IC5jMkfRPW0EiWmGxBCxvkIVcr0",
  authDomain: "acutus-law.firebaseapp.com",
  projectId: "acutus-law",
  storageBucket: "acutus-law.firebasestorage.app",
  messagingSenderId: "365327483803",
  appId: "1:365327483803:web:6d1a77d993dd81037ed73e",
  measurementId: "G-7S6B8ETQCS",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Analytics - only initialize in browser environments that support it
export const analytics = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export default app;
