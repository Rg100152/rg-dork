# RG DORK — Cyber Intelligence

A static Google Dork generator for OSINT and authorized security testing. Built with pure HTML, CSS, and JavaScript. No backend required.

Live demo: https://rg100152.github.io/rg-dork/

## Features

- Topic and domain based Google Dork generation.
- 8 dork categories: AI & Computing, Login Portals, Configuration Files, Sensitive Documents, Directory Listing, Error Messages, Cameras/IoT, Cloud Infrastructure.
- AI mode using Groq (free API) with local template fallback.
- 5 accent themes: Cyan, Mint, Lavender, Gold, Pink.
- Analytics counters stored in the browser (localStorage).
- Multi-page SPA: Dashboard, Topics, Analytics, Settings.

## Usage

1. Open `index.html` in a browser, or visit the live demo.
2. Enter a topic (e.g. `admin login`) or a domain (e.g. `example.com`).
3. Click **Scan** to generate dorks.
4. Click **Search** to open the query in Google, or **Copy** to copy it.

For AI mode, add a Groq API key in Settings.

## Files

- `index.html` — app shell
- `style.css` — theme and layout
- `dorks.js` — dork template library
- `script.js` — app logic
- `bg image.jpg`, `log.png`, `loading.gif` — media assets

## Disclaimer

For educational and authorized security testing only. All queries open directly in Google. Do not use against systems you do not own or have permission to test.