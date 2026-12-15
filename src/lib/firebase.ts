import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCP10Si3LH5X4akFvBuX7rP_ivXCdl_POw",
  authDomain: "scamoo.firebaseapp.com",
  projectId: "scamoo",
  storageBucket: "scamoo.firebasestorage.app",
  messagingSenderId: "507803262376",
  appId: "1:507803262376:web:c0954b128a54d80c4d519d",
  measurementId: "G-N3C5CTJR0L",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

if (typeof window !== "undefined") {
  void isSupported().then((supported) => {
    if (supported) getAnalytics(app);
  });
}
