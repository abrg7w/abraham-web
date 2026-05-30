# AGENTS.md

## Project Goal
- Build a fully functional, responsive web application.
- Target Architecture: Single Page Application (SPA) using HTML5, Tailwind CSS (via CDN), and vanilla JavaScript, OR a lightweight Node.js/Express server if a backend is requested.

## Environment & Mobile Port Forwarding
- **OS:** Ubuntu PRoot running inside Android Termux.
- **Local Host Address:** `http://127.0.0.1` or `http://localhost`
- **Default Dev Port:** `8080` (or `3000` for Node.js).
- **Testing Rule:** When a local server is started, explicitly print out:
  `👉 Open this link to test your website: http://localhost:8080`

## Developer & Server Commands
- **Install Python HTTP Server (Fallback):** No installation needed (uses native python3).
- **Start Static Web Server:** `python3 -m http.server 8080`
- **Start Node.js Server (if applicable):** `node server.js`

## Workspace & Code Quality Rules
1. **Absolute Paths:** Keep all files inside the root of this project folder (`index.html`, `styles.css`, `app.js`).
2. **CDN Usage:** Use standard, stable CDNs for libraries (like Tailwind CSS or FontAwesome). Do not run heavy `npm install` styling packages unless explicitly requested, to keep the mobile processor fast.
3. **Graceful Server Management:** Always start servers as a background process or prompt the user clearly before blocking the terminal session.
4. **Validation:** Ensure all scripts have proper error handling console logs so issues can be debugged directly via the mobile browser's Inspect Console.
