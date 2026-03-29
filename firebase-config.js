// 1. Add "connectFirestoreEmulator" to this import line at the top
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC4ssMUbuw99RSQ8-W5dW09e9aYgBlyQwE",
  authDomain: "planmyexam-pro-2026.firebaseapp.com",
  projectId: "planmyexam-pro-2026",
  storageBucket: "planmyexam-pro-2026.firebasestorage.app",
  messagingSenderId: "715707078733",
  appId: "1:715707078733:web:138d20efe612397f7fe404"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 2. Add the bridge logic BEFORE the export
if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
    console.log("Success! You are now connected to the Local Emulator.");
}

export { db };