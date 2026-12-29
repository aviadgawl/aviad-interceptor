/**
 * Local-only mode: Firebase is stubbed via Vite aliases (see src/shims/firebase).
 * This module remains for legacy default-import sites (`import firebaseApp from "firebase.js"`).
 */
import { initializeApp } from "firebase/app";

const firebaseApp = initializeApp();

export default firebaseApp;
