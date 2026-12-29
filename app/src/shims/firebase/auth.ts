/** Local-only stub — no Firebase Auth. */

type AuthCallback = (user: null) => void;

const auth = {
  currentUser: null as null,
  onAuthStateChanged(cb: AuthCallback) {
    queueMicrotask(() => cb(null));
    return () => undefined;
  },
};

export type User = never;

export const getAuth = () => auth;
export const onAuthStateChanged = (_auth: unknown, cb: AuthCallback) => {
  queueMicrotask(() => cb(null));
  return () => undefined;
};
export const signInWithCustomToken = async () => {
  throw new Error("Auth disabled in local-only mode");
};
export const signInWithEmailAndPassword = async () => {
  throw new Error("Auth disabled in local-only mode");
};
export const signInWithPopup = async () => {
  throw new Error("Auth disabled in local-only mode");
};
export const signInWithCredential = async () => {
  throw new Error("Auth disabled in local-only mode");
};
export const signInWithEmailLink = async () => {
  throw new Error("Auth disabled in local-only mode");
};
export const createUserWithEmailAndPassword = async () => {
  throw new Error("Auth disabled in local-only mode");
};
export const signOut = async () => undefined;
export const updateProfile = async () => undefined;
export const sendPasswordResetEmail = async () => undefined;
export const verifyPasswordResetCode = async () => "";
export const confirmPasswordReset = async () => undefined;
export const sendEmailVerification = async () => undefined;
export const sendSignInLinkToEmail = async () => undefined;
export const fetchSignInMethodsForEmail = async () => [] as string[];
export const getAdditionalUserInfo = () => null;
export const applyActionCode = async () => undefined;
export const GoogleAuthProvider = class {
  static credential = () => ({});
  addScope() {
    return this;
  }
  setCustomParameters() {
    return this;
  }
};
export const GithubAuthProvider = class {
  static credential = () => ({});
  addScope() {
    return this;
  }
};
export const SAMLAuthProvider = class {
  constructor(_providerId?: string) {}
};
export const OAuthProvider = class {
  constructor(_providerId?: string) {}
  addScope() {
    return this;
  }
  setCustomParameters() {
    return this;
  }
  credential() {
    return {};
  }
};

export default {
  getAuth,
  onAuthStateChanged,
  signOut,
};
