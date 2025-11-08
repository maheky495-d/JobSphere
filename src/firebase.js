import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyAK3TJxMG9OxphdYoItn3LXlSQAqfI1wWw",
  authDomain: "careernest-37148.firebaseapp.com",
  projectId: "careernest-37148",
  storageBucket: "careernest-37148.firebasestorage.app",
  messagingSenderId: "458383018337",
  appId: "1:458383018337:web:9c0635e23f639682cddd20",
  measurementId: "G-QKJRR0G9C7"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
