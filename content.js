// YouTube Distraction Blocker - Content Script
// Hides distracting elements from YouTube's interface

// Configuration of elements to hide
const ELEMENTS_TO_HIDE = [
  // Home page
  'ytd-browse[page-subtype="home"]',
  
  // Shorts tab
  'ytd-guide-entry-renderer a[href="/shorts"]',
  'ytd-mini-guide-entry-renderer a[href="/shorts"]',
  
  // Shorts content
  'ytd-reel-shelf-renderer',
  'ytd-reel-item-renderer',
  'ytd-rich-section-renderer:has(ytd-reel-shelf-renderer)',
  'ytd-rich-item-renderer:has(ytd-shorts-lockup-view-model)',
  
  // Shorts suggestions in the feed
  'ytd-rich-shelf-renderer[is-shorts]',
  'ytd-rich-item-renderer:has(ytd-shorts-lockup-view-model)',
  
  // Sidebar (optional)
  // 'ytd-guide-renderer', // Uncomment to hide the entire sidebar
  
  // Other distracting elements
  'ytd-rich-section-renderer:has(ytd-feed-nudge-renderer)',
  'ytd-statement-banner-renderer',
  'ytd-banner-promo-renderer',
  'ytd-inline-badge-renderer:has([label="Shorts"])'
];

// Function to hide elements
function hideElements() {
  ELEMENTS_TO_HIDE.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      // Check if the element is not already hidden
      if (element.style.display !== 'none') {
        element.style.display = 'none';
        console.log(`[YouTube Distraction Blocker] Element hidden: ${selector}`);
      }
    });
  });
}

// Function to hide elements with a MutationObserver
function observeAndHide() {
  // Hide elements already present
  hideElements();
  
  // Create a MutationObserver to monitor new elements
  const observer = new MutationObserver(mutations => {
    let shouldHide = false;
    
    mutations.forEach(mutation => {
      if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
        shouldHide = true;
      }
    });
    
    if (shouldHide) {
      hideElements();
    }
  });
  
  // Configure the observer
  const config = {
    childList: true,
    subtree: true
  };
  
  // Start observing
  observer.observe(document.body, config);
  
  // Return the observer so it can be stopped if necessary
  return observer;
}

// Function to detect URL changes in SPAs
function setupUrlChangeDetection() {
  let lastUrl = location.href;
  
  // Use a MutationObserver to detect URL changes
  const urlObserver = new MutationObserver(() => {
    const currentUrl = location.href;
    if (currentUrl !== lastUrl) {
      lastUrl = currentUrl;
      console.log(`[YouTube Distraction Blocker] URL changed: ${currentUrl}`);
      // Hide elements after URL change
      setTimeout(hideElements, 100);
    }
  });
  
  // Observe changes in the head element
  urlObserver.observe(document.querySelector('head'), {
    childList: true,
    subtree: true
  });
  
  return urlObserver;
}

// Function to hide navigation tabs
function hideNavigationTabs() {
  // Hide the Shorts tab in main navigation
  const shortsTab = document.querySelector('ytd-guide-entry-renderer a[href="/shorts"]');
  if (shortsTab) {
    shortsTab.closest('ytd-guide-entry-renderer').style.display = 'none';
  }
  
  // Hide the Shorts tab in mini navigation
  const miniShortsTab = document.querySelector('ytd-mini-guide-entry-renderer a[href="/shorts"]');
  if (miniShortsTab) {
    miniShortsTab.closest('ytd-mini-guide-entry-renderer').style.display = 'none';
  }
}

// Wait for DOM to load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('[YouTube Distraction Blocker] Extension loaded');
    hideElements();
    observeAndHide();
    setupUrlChangeDetection();
  });
} else {
  // DOM already loaded
  console.log('[YouTube Distraction Blocker] Extension loaded');
  hideElements();
  observeAndHide();
  setupUrlChangeDetection();
}

// Add listener for navigation changes
window.addEventListener('yt-navigate-start', () => {
  console.log('[YouTube Distraction Blocker] YouTube navigation detected');
});

window.addEventListener('yt-navigate-finish', () => {
  console.log('[YouTube Distraction Blocker] YouTube navigation finished');
  setTimeout(hideElements, 100);
});

// Hide navigation tabs
hideNavigationTabs();
