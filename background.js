// Set default values when the extension is first installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ isEnabled: true, idleMinutes: 5 });
  chrome.idle.setDetectionInterval(5 * 60);
});

// Listen for changes made in the popup window
chrome.storage.onChanged.addListener((changes) => {
  if (changes.idleMinutes) {
    // Chrome requires a minimum of 15 seconds for the idle timer
    const seconds = Math.max(15, changes.idleMinutes.newValue * 60);
    chrome.idle.setDetectionInterval(seconds);
  }
});

// The core logic: When the computer goes idle
chrome.idle.onStateChanged.addListener((newState) => {
  if (newState === "idle") {
    // Check if the master toggle is ON
    chrome.storage.local.get(["isEnabled"], (result) => {
      if (result.isEnabled) {
        // Find all tabs that are NOT active and NOT pinned
        chrome.tabs.query({ active: false, pinned: false }, (tabs) => {
          tabs.forEach((tab) => {
            // Only discard tabs that haven't been discarded yet
            if (!tab.discarded) {
              chrome.tabs.discard(tab.id);
            }
          });
        });
      }
    });
  }
});