/** Local-only stub — Cloud Functions never called. */

export const getFunctions = () => ({});

export const connectFunctionsEmulator = () => undefined;

export const httpsCallable = (_functions: unknown, _name: string) => {
  return async (_data?: unknown) => ({ data: null });
};

export default { getFunctions, httpsCallable, connectFunctionsEmulator };
