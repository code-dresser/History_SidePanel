// This tells Chrome: "When the user clicks the extension icon in the toolbar, open the Side Panel!"
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));