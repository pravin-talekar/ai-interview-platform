
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-2d56b.firebaseapp.com",
  projectId: "interviewiq-2d56b",
  storageBucket: "interviewiq-2d56b.firebasestorage.app",
  messagingSenderId: "856942451331",
  appId: "1:856942451331:web:67637353c4ed154dc599b6"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}