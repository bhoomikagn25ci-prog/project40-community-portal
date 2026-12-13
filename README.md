# Project 40 – Community Renewable Energy & Smart Waste-to-Energy Portal (Offline-First PWA)

An offline-first Progressive Web App (PWA) designed for Indian households, apartment Resident Welfare Associations (RWAs), and Gram Panchayats in **English**, **Kannada (ಕನ್ನಡ)**, and **Hindi (हिंदी)**.

## Folder Structure
- `index.html` — Main responsive PWA interface with floating bottom-right AI Waste Bot, Tailwind CSS, Chart.js, Leaflet, and HTML5 Canvas
- `app.js` — Complete ES6+ logic for the floating AI Waste Bot, habit streaks, Savings Jar, Green Pods, 7-Day Compost Journey, WhatsApp Card export, and Non-Cash Quiz Coin Store
- `firebase-sync.js` — Offline-first `localStorage` + Firebase Auth & Firestore queue adapter
- `manifest.json` — PWA installable web manifest
- `sw.js` — Service Worker for offline caching
- `.vscode/settings.json` — Pre-configured VS Code Live Server settings

## How to Run in VS Code
1. Extract `project-40-portal.zip` and open the `project-40-portal` folder in **VS Code**.
2. Install the **Live Server** extension by Ritwick Dey (if not already installed).
3. Click **"Go Live"** in the bottom-right status bar of VS Code (opens `http://127.0.0.1:5500`).
4. (Optional) To connect live cloud sync across devices, paste your Firebase Web App credentials into `FIREBASE_CONFIG` inside `firebase-sync.js`.
