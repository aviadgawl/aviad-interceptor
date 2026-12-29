import Logger from "lib/logger";

const STORAGE_KEY = "__rq_local_storage_super_object__";

const readAll = (): Record<string, any> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, any>;
  } catch (error) {
    Logger.error("[LocalStorageClient] Failed to read storage", error);
    return {};
  }
};

const writeAll = (data: Record<string, any>) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    Logger.error("[LocalStorageClient] Failed to write storage", error);
  }
};

/**
 * Browser localStorage client used when not running as extension/desktop.
 * Rules and settings persist under a single super-object key.
 */
export class BaseStorageClient {
  /** get */
  async getStorageObject(key: string): Promise<any> {
    const all = readAll();
    return all[key];
  }

  /** getAll */
  async getStorageSuperObject(): Promise<Record<string, any>> {
    return readAll();
  }

  /** Save Multiple */
  async saveStorageObject(object: Record<string, any>) {
    const all = readAll();
    writeAll({ ...all, ...object });
  }

  /** Remove */
  async removeStorageObject(key: string) {
    const all = readAll();
    delete all[key];
    writeAll(all);
  }

  /** Remove Multiple */
  async removeStorageObjects(keys: string[]): Promise<any> {
    const all = readAll();
    keys.forEach((key) => {
      delete all[key];
    });
    writeAll(all);
  }

  /** Reset */
  async clearStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      Logger.error("[LocalStorageClient] Failed to clear storage", error);
    }
  }
}
