/** Local-only stub — no Firebase network calls. */
const fakeApp = { name: "[DEFAULT]", options: {}, automaticDataCollectionEnabled: false };

export const initializeApp = () => fakeApp;
export const getApp = () => fakeApp;
export const getApps = () => [fakeApp];
export const deleteApp = async () => undefined;
export default { initializeApp, getApp, getApps, deleteApp };
