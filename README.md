# Sidepanel History Explorer

A lightweight, persistent browser extension that brings your browsing history into a convenient side panel. Built for Microsoft Edge and Google Chrome, this tool allows you to search, manage, and navigate your recent history without having to open a new tab or disrupt your workflow.

## ✨ Features

* **Quick Access:** Opens instantly in the browser's native side panel.
* **Live Search:** Instantly filter your history by page title or URL.
* **Chronological Grouping:** Automatically organizes history into easy-to-read sections (Today, Yesterday, and specific dates).
* **Theme Support:** Built-in Dark Mode and Light Mode toggle, with your preference saved automatically.
* **History Management:** Quickly delete individual items from your browsing history with a single click.
* **Smart Navigation:** Left-click an item to open it in your current tab, or middle-click to open it silently in a background tab.

## 🛠️ Tech Stack

* **Frontend:** Vanilla JavaScript, HTML5, CSS3 (with CSS variables for theming).
* **APIs Used:** Chrome Extensions API (`chrome.sidePanel`, `chrome.history`, `chrome.storage`, `chrome.tabs`).

## 🚀 Installation (Developer Mode)

Since this extension is not published on the web store, you can easily install it locally:

**For Microsoft Edge:**
1. Open Edge and navigate to `edge://extensions/`.
2. Turn on **Developer mode** (toggle usually located in the bottom left or top right).
3. Click on **Load unpacked**.
4. Select the folder containing this repository's files.
5. Click the extension icon in your toolbar to open the side panel!

**For Google Chrome:**
1. Open Chrome and navigate to `chrome://extensions/`.
2. Turn on **Developer mode** (toggle in the top right corner).
3. Click on **Load unpacked**.
4. Select the folder containing this repository's files.
5. Pin the extension to your toolbar and click it to open the side panel.


## 💡 Motivation

This project was built as a personal utility to streamline history management. It serves as a practical exploration of browser extension architecture, local storage persistence, and native browser APIs.