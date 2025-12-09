import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
// Auth is optional - only import if needed
// import { getAuth, Auth } from "firebase/auth";
import { getAnalytics, Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    "AIzaSyDxIrhNF1mHp4WthRKdzhaUEkL9iTNDo4k",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "map-game-db-project.firebaseapp.com",
  projectId:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "map-game-db-project",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "map-game-db-project.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "869818891128",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    "1:869818891128:web:e724e224e64b330773268d",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-HD64ECXBMS",
};

let app: FirebaseApp;
let db: Firestore;
let analytics: Analytics | null = null;

if (typeof window !== "undefined") {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    if (process.env.NODE_ENV === "production") {
      try {
        analytics = getAnalytics(app);
      } catch (error) {
        // Analytics initialization is optional
        console.warn("Analytics initialization failed:", error);
      }
    }
  } else {
    app = getApps()[0];
  }
  db = getFirestore(app);
} else {
  // Server-side fallback
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

// Auth is not needed for this app (using guest mode)
// To enable auth later, uncomment and enable Firebase Authentication in console
// export const auth = typeof window !== "undefined" ? getAuth(app) : null;

export { db, analytics };
export default app;
