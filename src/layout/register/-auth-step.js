// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVFRc6VD1CoN1v07OdmI6sldjqnwZ4pl0",
  authDomain: "explore-email-password--auth.firebaseapp.com",
  projectId: "explore-email-password--auth",
  storageBucket: "explore-email-password--auth.firebasestorage.app",
  messagingSenderId: "313443999758",
  appId: "1:313443999758:web:c10f50841ee7a35ab91c5f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);