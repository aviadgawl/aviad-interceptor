import { SYNC_CONSTANTS } from "./syncConstants";

declare global {
  interface Window {
    uid: string | undefined;
    isSyncEnabled: boolean | undefined;
    currentlyActiveWorkspaceTeamId: string | undefined;
  }
}
export type SyncType = keyof typeof SYNC_CONSTANTS.SYNC_TYPES;
export type AppMode = "EXTENSION" | "DESKTOP";

/** Local-only: never sync records to Firebase. */
export const doSyncRecords = async (
  _records: any,
  _syncType: SyncType,
  _appMode: AppMode,
  _options: { forceSync?: boolean; workspaceId?: string } = {}
): Promise<void> => {
  return;
};

/** Local-only: sync state is always off. */
export const setSyncState = async (_uid: string, _state: boolean, _appMode: AppMode): Promise<boolean> => {
  window.isSyncEnabled = false;
  return true;
};

export const syncRecordsRemoval = async (_recordIds: string[], _appMode: AppMode): Promise<void> => {
  return;
};
