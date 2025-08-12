// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfw0HPGtZuhiZvVCBQTQL2L6Xjvz6zzUg",
  authDomain: "matchxwaiting-list.firebaseapp.com",
  projectId: "matchxwaiting-list",
  storageBucket: "matchxwaiting-list.firebasestorage.app",
  messagingSenderId: "172350588880",
  appId: "1:172350588880:web:e82d113598d54f80ea9bd5",
  measurementId: "G-NX33F623VM"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);