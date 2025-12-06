// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyAlNw3Blvk3QjRmfMYJ50plfajQMOSbULc",
  authDomain: "fir-authentication-l2.firebaseapp.com",
  projectId: "fir-authentication-l2",
  storageBucket: "fir-authentication-l2.firebasestorage.app",
  messagingSenderId: "20791083420",
  appId: "1:20791083420:web:efd7a52c267ee95b9e8859",
  measurementId: "G-4PDFE87PQ7"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Sign up
window.signup = function () {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    createUserWithEmailAndPassword(auth, email, password)
        .then(() => showMessage("Signup successful!"))
        .catch((err) => showMessage(err.message));
};

// Login
window.login = function () {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then(() => showMessage("Login successful!"))
        .catch((err) => showMessage(err.message));
};

// Message display
function showMessage(msg) {
    document.getElementById("msg").innerText = msg;
}
