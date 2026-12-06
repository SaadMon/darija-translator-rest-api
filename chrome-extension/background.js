chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translate-selection",
    title: "Translate to Darija",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "translate-selection") return;

  // 1. Save the selected text first
  chrome.storage.session.set({ textToTranslate: info.selectionText });

  // 2. Open the side panel synchronously (must not await before this line)
  chrome.sidePanel.open({ windowId: tab.windowId });
});