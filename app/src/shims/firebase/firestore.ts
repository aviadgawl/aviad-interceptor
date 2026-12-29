/** Local-only stub — no Firestore. */

export type DocumentData = Record<string, unknown>;

export class Timestamp {
  constructor(public seconds: number, public nanoseconds: number = 0) {}

  static now(): Timestamp {
    return Timestamp.fromDate(new Date());
  }

  static fromDate(date: Date): Timestamp {
    return new Timestamp(Math.floor(date.getTime() / 1000), (date.getTime() % 1000) * 1e6);
  }

  static fromMillis(ms: number): Timestamp {
    return Timestamp.fromDate(new Date(ms));
  }

  toDate(): Date {
    return new Date(this.seconds * 1000 + this.nanoseconds / 1e6);
  }

  toMillis(): number {
    return this.seconds * 1000 + this.nanoseconds / 1e6;
  }
}

const emptySnap = {
  exists: () => false,
  data: () => undefined,
  id: "",
  empty: true,
  docs: [] as unknown[],
  forEach: () => undefined,
  size: 0,
};

export const getFirestore = () => ({});
export const connectFirestoreEmulator = () => undefined;
export const doc = (..._args: unknown[]) => ({ path: "", id: "" });
export const collection = (..._args: unknown[]) => ({ path: "" });
export const query = (..._args: unknown[]) => ({});
export const where = (..._args: unknown[]) => ({});
export const orderBy = (..._args: unknown[]) => ({});
export const limit = (..._args: unknown[]) => ({});
export const startAfter = (..._args: unknown[]) => ({});
export const endBefore = (..._args: unknown[]) => ({});
export const limitToLast = (..._args: unknown[]) => ({});
export const documentId = () => ({});
export const getDoc = async () => emptySnap;
export const getDocs = async () => emptySnap;
export const setDoc = async () => undefined;
export const addDoc = async () => ({ id: "" });
export const updateDoc = async () => undefined;
export const deleteDoc = async () => undefined;
export const deleteField = () => undefined;
export const arrayUnion = (..._args: unknown[]) => undefined;
export const arrayRemove = (..._args: unknown[]) => undefined;
export const increment = (_n?: number) => undefined;
export const serverTimestamp = () => undefined;
export const onSnapshot = (_ref: unknown, onNext?: (snap: typeof emptySnap) => void) => {
  if (typeof onNext === "function") {
    queueMicrotask(() => onNext(emptySnap));
  }
  return () => undefined;
};
export const writeBatch = () => ({
  set: () => undefined,
  update: () => undefined,
  delete: () => undefined,
  commit: async () => undefined,
});
export const runTransaction = async (_db: unknown, updateFn: (tx: unknown) => Promise<unknown>) => {
  const tx = {
    get: async () => emptySnap,
    set: () => undefined,
    update: () => undefined,
    delete: () => undefined,
  };
  return updateFn(tx);
};

export default {
  getFirestore,
  Timestamp,
  doc,
  collection,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  onSnapshot,
};
