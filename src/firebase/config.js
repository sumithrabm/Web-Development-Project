import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDhzzt_QfVzknPay9UgxuSnIeB-Rryxn5o",
  authDomain: "portfolio-cdd77.firebaseapp.com",
  projectId: "portfolio-cdd77",
  storageBucket: "portfolio-cdd77.firebasestorage.app",
  messagingSenderId: "821520477596",
  appId: "1:821520477596:web:4c21f53db4411605bb6c59",
  measurementId: "G-HL3LHLVPDS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Enable persistent auth state
setPersistence(auth, browserLocalPersistence)
  .catch((error) => {
    console.error('Auth persistence error:', error);
  });

// Initialize Google Auth Provider with custom parameters
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});
export { googleProvider };

// Admin emails array - used for access control
export const ADMIN_EMAILS = ["sumithrabm08@gmail.com"];

// Collection names
export const COLLECTIONS = {
  CONTACTS: 'contacts'
};