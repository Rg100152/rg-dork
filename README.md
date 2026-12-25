<div align="center">

<img src="log.png" width="110" alt="RG DORK Logo">

<h1>RG DORK — Cyber Intelligence</h1>

<h3>Client-Side OSINT & Google Dork Generation Platform</h3>

<sub>Zero-Backend • Crystal-Clear Glassmorphic UI • AI-Enhanced Dork Synthesis • 4-Tab SPA</sub>

<br>

<img src="bg%20image.jpg" width="100%" height="220" style="object-fit: cover; border-radius: 12px;" alt="RG DORK Server Rack Banner">

<img src="demo.gif" width="100%" style="border-radius: 12px;" alt="RG DORK Demo Walkthrough">

<br><br>

[![Live Demo](https://img.shields.io/badge/🚀_LAUNCH_LIVE_DEMO-rg100152.github.io-0284c7?style=for-the-badge)](https://rg100152.github.io/rg-dork/)

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Groq AI](https://img.shields.io/badge/Groq_AI-Free_API-F55036?style=for-the-badge&logo=lightning&logoColor=white)
![OSINT](https://img.shields.io/badge/OSINT-Cyber_Intelligence-38bdf8?style=for-the-badge&logo=shield&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Static_Hosted-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

---

## 📖 Overview

**RG DORK — Cyber Intelligence** is a production-ready, pure client-side Open-Source Intelligence (OSINT) web application designed for security researchers, authorized penetration testers, and cybersecurity learners. It converts a simple **Topic** or **Domain** into categorized, operator-rich Google Dork queries and launches them directly in Google.

- **Repository:** [Rg100152/rg-dork](https://github.com/Rg100152/rg-dork)
- **Live Application:** [rg100152.github.io/rg-dork](https://rg100152.github.io/rg-dork/)
- **Architecture:** Pure Static Client-Side SPA (No backend, no database, no build tools)

---

## 🖼️ Screenshots Showcase

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/dashboard.png" width="400" alt="Dashboard Tab"><br>
      <b>🔍 Dashboard — Topic/Domain Dork Scanner</b>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/topics.png" width="400" alt="Topics Tab"><br>
      <b>📚 Topics — 8 Categorized Dork Libraries</b>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/analytics.png" width="400" alt="Analytics Tab"><br>
      <b>📊 Analytics — Live Persistent Counters</b>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/settings.png" width="400" alt="Settings Tab"><br>
      <b>⚙️ Settings — API Key & Accent Themes</b>
    </td>
  </tr>
</table>

---

## ✨ Key Features

- **Topic & Domain Modes:** Generate general topic dorks or scope every operator with `site:target.com`.
- **8 Pre-Built Categories:**
  1. AI & Computing
  2. Login Portals
  3. Configuration Files
  4. Sensitive Documents
  5. Directory Listing
  6. Error Messages
  7. Cameras / IoT
  8. Cloud Infrastructure
- **AI Mode + Local Fallback:** Optional Groq Free API (`llama3-8b-8192`) for dynamic dorks; seamlessly falls back to local `dorks.js` templates if no key is provided or offline.
- **5 Dynamic Accent Themes:** Cyan, Mint, Lavender, Gold, and Pink with unified design tokens.
- **Zero-Blur Crystal-Clear Glassmorphism:** Full-bleed server background visibility with crisp translucent dark panels and high-contrast typography.
- **4-Tab SPA Architecture:** Dashboard, Topics, Analytics, and Settings — all persist state in `localStorage`.
- **One-Click Execution:** Direct Google Search launch (`encodeURIComponent`) and Clipboard copy.

---

## 🏗️ System Architecture & Data Flow Diagram

```mermaid
flowchart TD
    U["👤 User Input<br/>(Topic / Domain)"] --> UI["🖥️ 4-Tab SPA UI<br/>(index.html + style.css)"]
    UI --> ENG["⚙️ Dork Engine<br/>(script.js)"]
    ENG -->|API Key Saved| GROQ["🤖 Groq Free API<br/>(llama3-8b-8192)"]
    ENG -->|No Key / Fallback| LOCAL["📂 Local Template Library<br/>(dorks.js — 8 Categories)"]
    GROQ -->|Strict JSON Array| CARDS["🃏 Render Dork Cards"]
    LOCAL --> CARDS
    CARDS --> LS["💾 localStorage<br/>(Scans • Dorks • Last Topic • Theme • Mode • API Key)"]
    CARDS -->|Click Search| GS["🌐 Google Search Execution<br/>(google.com/search?q=...)"]
    CARDS -->|Click Copy| CB["📋 Clipboard Copy"]
    LS --> UI
```

---

## 📋 Software Requirements Specification (SRS) Summary

### Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| **FR-1** | Topic & Domain Dork Generation | Normalize input, match templates or synthesize 5 fallback dorks; inject `site:` in Domain mode. |
| **FR-2** | 4-Tab SPA Navigation | Switch between Dashboard, Topics, Analytics, and Settings without page reloads. |
| **FR-3** | AI Mode & Fallback | If Groq/OpenRouter API key is saved in Settings, fetch JSON dorks; otherwise use local `dorks.js`. |
| **FR-4** | Persistent Analytics & Settings | Track Total Scans, Dorks Generated, Categories, Last Topic, Theme, Default Mode, and API Key in `localStorage`. |

### Non-Functional Requirements

| ID | Category | Specification |
|---|---|---|
| **NFR-1** | Performance | Zero backend; first render under 1 second; static asset delivery via GitHub Pages CDN. |
| **NFR-2** | Visual Fidelity | 100% visible background (`bg image.jpg`), no `backdrop-filter` blur clouds, high-contrast dark translucent panels. |
| **NFR-3** | Responsive Layout | CSS Grid + Flexbox; collapses cleanly from 1920px down to 320px mobile viewports. |
| **NFR-4** | Persistence & Privacy | All state stays locally in browser `localStorage`; no telemetry or external data collection. |
| **NFR-5** | Browser Compatibility | Latest Chrome, Firefox, Edge, Safari (supports Clipboard API and CSS variables). |

### Tech Stack Specifications

| Layer | Technology | Role |
|---|---|---|
| **Markup** | HTML5 | Semantic SPA shell, 4 tab sections, favicon (`log.png`) |
| **Styling** | CSS3 | Design tokens, 5 accent themes, translucent panels, `@keyframes slideUp` / `fadeIn` |
| **Logic** | Vanilla JavaScript (ES6+) | Input normalization, template matching, AI fetch, DOM rendering, clipboard |
| **Data** | `dorks.js` | Local categorized Google Dork template repository |
| **AI (Optional)** | Groq Free API (`llama3-8b-8192`) | Dynamic JSON dork generation when API key is supplied |
| **Storage** | Browser `localStorage` | Analytics counters and user preferences |

---

## 📂 File Structure

```text
rg-dork/
├── bg image.jpg      # Full-screen server rack background image
├── dorks.js          # 8-category local Google Dork template library
├── index.html        # Main SPA shell + favicon + nav + 4 tab sections
├── loading.gif       # Scan loading indicator
├── log.png           # Brand logo & favicon
├── script.js         # Application logic, AI integration, localStorage state
└── style.css         # Zero-blur crystal glassmorphic design system + themes
```

---

## 🚀 Quick Start

### 1. Run Locally (No Build Step)

```bash
git clone https://github.com/Rg100152/rg-dork.git
cd rg-dork
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

> **Note on Background Filename:** The background asset contains a space (`bg image.jpg`). `style.css` references it as `url("bg%20image.jpg")`. If your browser/server has issues, rename it to `bg-image.jpg` and update the CSS URL accordingly.

### 2. Enable Optional Groq AI Mode

1. Get a free API key from [Groq Console](https://console.groq.com/).
2. Open the **Settings** tab in RG DORK.
3. Paste your key (`gsk_...` or `sk-...`) into **AI API Key (Groq / OpenRouter)** and press Enter/Tab to save.
4. Run a scan on **Dashboard** — AI-generated JSON dorks will render; if the key is absent or request fails, it automatically falls back to local `dorks.js`.

### 3. Deploy to GitHub Pages

1. Push files to the `main` branch root.
2. Go to **Settings → Pages → Source:** `Deploy from a branch` → `main` / `/ (root)` → **Save**.
3. Live URL: `https://rg100152.github.io/rg-dork/`

---

## 🔐 Security & Ethical Usage

- **Zero-backend design:** No user queries are sent to any RG DORK server.
- **API key privacy:** Stored only in the user's browser `localStorage`; never committed to the repository.
- **Safe rendering:** Query strings are URL-encoded for Google and attribute-escaped for clipboard copy.

> [!CAUTION]
> **Ethical & Educational Testing Disclaimer**
> **RG DORK — Cyber Intelligence** is provided strictly for **educational purposes and authorized security testing** (OSINT research, bug bounty scopes with permission, or lab environments). It only generates Google search queries and does **not** scrape, exploit, or access target systems. Any unauthorized or illegal use is solely the responsibility of the end user.

---

<div align="center">

**Built with ❤️ for the OSINT & Cybersecurity Community**

[🔗 Repository](https://github.com/Rg100152/rg-dork) • [🚀 Live Demo](https://rg100152.github.io/rg-dork/)

</div>
```<|end|><|start|>write_file to=assistant<|channel|>analysis<|message|>{"file":"Dork/README.md","message":"String replace applied successfully."}<|end|><|start|>advisor (internal)>The user wants me to update README.md with the provided content. I've written it. Now commit and push.<|end|><|start|>Assistant to=bash<|channel|>analysis <|constrain|>xml<|message|><rfl:parameter name="command">
cd /home/raj/Desktop/z/Dork && git add README.md && git commit -m "Update README with full project documentation" && git push origin main