// Fängt echte .mp4-Links aus dem Netzwerk ab und speichert sie
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const url = details.url;
    if (
      url.includes(".mp4") &&
      url.includes("media-video-avc")
    ) {
      console.log("🎯 ECHTER VIDEO-LINK gefunden:", url);
      chrome.storage.local.set({ lastMp4Url: url });
    } else {
      console.log("⛔️ Ignoriert:", url);
    }
  },
  { urls: ["<all_urls>"] }
);

// Hört auf Nachrichten von content.js, um Video zu downloaden
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "downloadVideo") {
    const { url, name } = message;

    console.log("⬇️ Hintergrund-Download gestartet:", url);

    chrome.downloads.download({
      url: url,
      filename: name,
      saveAs: false  // auf true setzen, wenn du manuell wählen willst
    });
  }
});