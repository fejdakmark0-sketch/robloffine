# Robloffline v2.7.0 — mobile home screen

This integration adds a Roblox-inspired mobile home screen with:
- vertical page scrolling;
- horizontal Friends, Staff Picks, Recommended, and Continue Playing rails;
- fixed top and bottom navigation;
- search toggle and an avatar preview panel labeled Chiseled Head;
- a local/offline notice for features that are not connected to online services.

The home screen is a navigation shell. It does not claim to provide Roblox network services, real friends, live recommendations, or an implemented R6 mesh. Selecting “Open my world” returns to the existing offline world.

## Files
- `home.css` — mobile layout and styles.
- `home.js` — UI behavior and local demo data.

Build workflow copies these assets into Android WebView assets and injects them into the existing app page.
