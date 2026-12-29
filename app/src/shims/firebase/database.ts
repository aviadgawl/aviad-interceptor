/** Local-only stub — no Realtime Database. */

const emptySnap = {
  exists: () => false,
  val: () => null,
  key: null as string | null,
  forEach: () => false,
};

export type DataSnapshot = typeof emptySnap;
export type DatabaseReference = { path: string };

export const getDatabase = () => ({});
export const connectDatabaseEmulator = () => undefined;
export const ref = (_db?: unknown, path?: string): DatabaseReference => ({ path: path ?? "" });
export const child = (parent: DatabaseReference, path: string): DatabaseReference => ({
  path: `${parent.path}/${path}`,
});
export const get = async () => emptySnap;
export const set = async () => undefined;
export const update = async () => undefined;
export const remove = async () => undefined;
export const onValue = (
  _ref: unknown,
  onNext?: (snap: typeof emptySnap) => void,
  _onError?: (err: Error) => void
) => {
  if (typeof onNext === "function") {
    queueMicrotask(() => onNext(emptySnap));
  }
  return () => undefined;
};

export default {
  getDatabase,
  ref,
  get,
  set,
  update,
  remove,
  onValue,
};
