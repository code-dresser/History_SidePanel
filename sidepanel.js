// --- THEME LOGIC (Dark Default) ---
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('darkModeToggle');
  
  // Check if user explicitly saved Light Mode
  chrome.storage.local.get(['lightMode'], (result) => {
    if (result.lightMode) {
      document.body.classList.add('light-mode');
      toggle.checked = false; // Turn the "Dark Mode" switch off
    }
  });

  toggle.addEventListener('change', () => {
    if (!toggle.checked) {
      document.body.classList.add('light-mode');
      chrome.storage.local.set({ lightMode: true });
    } else {
      document.body.classList.remove('light-mode');
      chrome.storage.local.set({ lightMode: false });
    }
  });
});

// Helper to format timestamps
function getDateGroupLabel(timestamp) {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return "TODAY";
  } else if (date.toDateString() === yesterday.toDateString()) {
    return "YESTERDAY";
  } else {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const historyList = document.getElementById('history-list');
  const searchInput = document.getElementById('searchInput');
  const refreshBtn = document.getElementById('refreshBtn');

  // --- REUSABLE HISTORY FETCHER ---
  function loadHistory() {
    // Clear out the old list
    historyList.innerHTML = '';
    searchInput.value = ''; // Reset search on refresh

    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);

    chrome.history.search({ 
      text: '', 
      maxResults: 600, 
      startTime: thirtyDaysAgo 
    }, (results) => {
      if (results.length === 0) {
        historyList.innerHTML = '<div style="padding: 15px; text-align: center; color: var(--text-muted);">No history found.</div>';
        return;
      }

      let currentGroup = "";

      results.forEach((item) => {
        const itemGroup = getDateGroupLabel(item.lastVisitTime);
        
        if (itemGroup !== currentGroup) {
          const spacer = document.createElement('div');
          spacer.className = 'date-spacer';
          spacer.textContent = `------- ${itemGroup} -------`;
          historyList.appendChild(spacer);
          currentGroup = itemGroup; 
        }

        const itemDiv = document.createElement('div');
        itemDiv.className = 'history-item';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'item-info';
        
        const titleSpan = document.createElement('div');
        titleSpan.className = 'item-title';
        titleSpan.textContent = item.title || new URL(item.url).hostname; 
        titleSpan.title = item.title || item.url; 

        const urlSpan = document.createElement('div');
        urlSpan.className = 'item-url';
        urlSpan.textContent = item.url;

        infoDiv.appendChild(titleSpan);
        infoDiv.appendChild(urlSpan);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '×';
        deleteBtn.title = "Delete from history";

        infoDiv.addEventListener('mouseup', (e) => {
          if (e.button === 1) {
            e.preventDefault();
            chrome.tabs.create({ url: item.url, active: false });
          } else if (e.button === 0) {
            chrome.tabs.create({ url: item.url, active: true });
          }
        });

        deleteBtn.addEventListener('click', (e) => {
          e.stopPropagation(); 
          const prevNode = itemDiv.previousElementSibling;
          const nextNode = itemDiv.nextElementSibling;

          chrome.history.deleteUrl({ url: item.url }, () => {
            itemDiv.remove();
            if (prevNode && prevNode.classList.contains('date-spacer')) {
              if (!nextNode || nextNode.classList.contains('date-spacer')) {
                prevNode.remove();
              }
            }
          });
        });

        itemDiv.appendChild(infoDiv);
        itemDiv.appendChild(deleteBtn);
        historyList.appendChild(itemDiv);
      });
    });
  }

  // Load history instantly on open
  loadHistory();

  // Load history when Refresh is clicked
  refreshBtn.addEventListener('click', loadHistory);

  // Live Search Logic
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const allItems = document.querySelectorAll('.history-item');
    const allSpacers = document.querySelectorAll('.date-spacer');

    allItems.forEach(item => {
      if (item.textContent.toLowerCase().includes(searchTerm)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });

    allSpacers.forEach(spacer => {
      let nextEl = spacer.nextElementSibling;
      let hasVisibleItem = false;

      while (nextEl && !nextEl.classList.contains('date-spacer')) {
        if (nextEl.style.display !== 'none') {
          hasVisibleItem = true;
          break;
        }
        nextEl = nextEl.nextElementSibling;
      }

      spacer.style.display = hasVisibleItem ? 'block' : 'none';
    });
  });
});