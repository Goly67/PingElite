// Firebase initialization and re-exports (ES module)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword as _createUserWithEmailAndPassword,
  signInWithEmailAndPassword as _signInWithEmailAndPassword,
  signOut as _signOut,
  onAuthStateChanged as _onAuthStateChanged,
  updateProfile as _updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import {
  getDatabase,
  ref as _ref,
  set as _set,
  get as _get,
  update as _update
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAxqk-67h5ns9_b7MhN-7FRi2bm3vgfI3k",
  authDomain: "pingelite-aa306.firebaseapp.com",
  projectId: "pingelite-aa306",
  storageBucket: "pingelite-aa306.firebasestorage.app",
  messagingSenderId: "559396074346",
  appId: "1:559396074346:web:a1a611476e703b22966b13",
  measurementId: "G-S3H0XQ13K6"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// Initialize Realtime Database with user-provided URL
const db = getDatabase(app, 'https://pingelite-aa306-default-rtdb.asia-southeast1.firebasedatabase.app');

export {
  auth,
  db,
  _createUserWithEmailAndPassword as createUserWithEmailAndPassword,
  _signInWithEmailAndPassword as signInWithEmailAndPassword,
  _signOut as signOut,
  _onAuthStateChanged as onAuthStateChanged,
  _updateProfile as updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  // Realtime Database helpers
  _ref as rtdbRef,
  _set as rtdbSet,
  _get as rtdbGet,
  _update as rtdbUpdate
};
