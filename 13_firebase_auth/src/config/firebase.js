// import { initializeApp } from "firebase/app";
// const firebaseConfig = {
//   apiKey: "AIzaSyACzEbexWfBI89Mf_ceMX3zZlG_gYCPcPQ",
//   authDomain: "fir-auth-8913e.firebaseapp.com",
//   projectId: "fir-auth-8913e",
//   storageBucket: "fir-auth-8913e.firebasestorage.app",
//   messagingSenderId: "615016933230",
//   appId: "1:615016933230:web:e0dfbbba443a92bc44c37f"
// };

// const app = initializeApp(firebaseConfig);





import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider()

export default app
