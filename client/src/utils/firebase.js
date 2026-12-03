
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "ai-interview-platform-a0d7b.firebaseapp.com",
  projectId: "ai-interview-platform-a0d7b",
  storageBucket: "ai-interview-platform-a0d7b.firebasestorage.app",
  messagingSenderId: "313835789306",
  appId: "1:313835789306:web:9d21519ca3bee22da46243"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}