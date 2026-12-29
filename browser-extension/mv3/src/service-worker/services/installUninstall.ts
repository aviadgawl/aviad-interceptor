import { initBlockedDomainsStorage } from "../../utils";

const handleExtensionInstalledOrUpdated = (details: chrome.runtime.InstalledDetails) => {
  if (details.reason === chrome.runtime.OnInstalledReason.INSTALL) {
    initBlockedDomainsStorage();
    // Local-only: do not open beta.requestly.com (or any remote landing page)
  }

  if (details.reason === chrome.runtime.OnInstalledReason.UPDATE) {
    initBlockedDomainsStorage();
  }
};

export const handleInstallUninstall = () => {
  chrome.runtime.onInstalled.addListener(handleExtensionInstalledOrUpdated);
  // Local-only: clear uninstall tracking URL (no remote goodbye page)
  chrome.runtime.setUninstallURL("");
};
