/** Local-only stub — no Firebase Storage. */

export const getStorage = () => ({});
export const connectStorageEmulator = () => undefined;
export const ref = (_storage?: unknown, path?: string) => ({ fullPath: path ?? "" });
export const uploadBytes = async () => ({ ref: { fullPath: "" } });
export const getDownloadURL = async () => "";
export const getBlob = async () => new Blob();
export const deleteObject = async () => undefined;

export default {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
};
