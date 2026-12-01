
// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";



import { getAuth,
   createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
     onAuthStateChanged,
     signOut,
      // sendPasswordResetEmail,
      sendEmailVerification ,
      } from "firebase/auth";
// import { getFirestore, collection, addDoc,onSnapshot  } from "firebase/firestore";
import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    deleteDoc,
    doc,
    getDocs,
    updateDoc,
      writeBatch,
} from "firebase/firestore"




// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDeuv19shQZCfxbdlsyLJ3GC1U8vCmq3KI",
  authDomain: "upskill-60b3f.firebaseapp.com",
  projectId: "upskill-60b3f",
  storageBucket: "upskill-60b3f.firebasestorage.app",
  messagingSenderId: "705054896332",
  appId: "1:705054896332:web:13d026ba798edde64ad269"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);



// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
export {
  app,
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signOut,
   db,
  collection,
  addDoc,
  onSnapshot,
   deleteDoc,
    doc,
    getDocs,
    updateDoc,  writeBatch,
}