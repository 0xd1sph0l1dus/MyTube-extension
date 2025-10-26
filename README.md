# YouTube Distraction Blocker

Browser extension to hide distracting elements from YouTube's interface.

## Features

- Hides YouTube home page
- Hides the "Shorts" tab and content
- Hides Shorts suggestions in the feed
- Works with dynamic interface loading (SPA)
- Compatible with Brave and Chromium
- Uses Manifest V3

## Installation

1. Open `chrome://extensions` in your browser
2. Enable "Developer mode"
3. Click on "Load unpacked extension"
4. Select this extension's folder

## File Structure

- `manifest.json` - Extension configuration
- `content.js` - Main script that hides elements
- `styles.css` - Additional styles to hide elements
- `icons/` - Folder for extension icons (to be created)

## CSS Selectors Used

The extension uses specific CSS selectors to identify and hide unwanted elements:

- `ytd-browse[page-subtype="home"]` - Home page
- `ytd-guide-entry-renderer a[href="/shorts"]` - Shorts tab
- `ytd-mini-guide-entry-renderer a[href="/shorts"]` - Shorts tab (mini version)
- `ytd-reel-shelf-renderer` - Shorts section
- `ytd-rich-shelf-renderer[is-shorts]` - Shorts suggestions in feed
- And other selectors for distracting elements

## Maintenance

To maintain this extension long-term, it may be necessary to update CSS selectors if YouTube changes its interface. To do this:

1. Use the browser's element inspector to identify new selectors
2. Update the `ELEMENTS_TO_HIDE` arrays in `content.js` and CSS rules in `styles.css`
3. Reload the extension in `chrome://extensions`
