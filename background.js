chrome.action.onClicked.addListener(async (tab) => {
  if (!tab || !tab.id || tab.url.startsWith('chrome://') || tab.url.startsWith('edge://')) {
    return;
  }

  try {
    const dataUrl = await chrome.tabs.captureVisibleTab(null, { format: 'png' });
    
    chrome.tabs.sendMessage(tab.id, { action: "start_crop", image: dataUrl }, () => {
      if (chrome.runtime.lastError) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        }).then(() => {
          chrome.tabs.sendMessage(tab.id, { action: "start_crop", image: dataUrl });
        });
      }
    });
  } catch (error) {
    console.error("Screenshot failed:", error);
  }
});