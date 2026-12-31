Workout Logger & Muscle Map (Offline-First PWA)
================================================

Files included:
- index.html             Main app interface & inline Front/Back SVG muscle diagrams
- styles.css             Mobile-first dark theme CSS
- app.js                 3-day Push / Pull / Legs routine (26 exercises), localStorage logging, JSON backup/restore
- manifest.json          Android PWA install manifest (standalone mode)
- sw.js                  Offline-first Service Worker cache
- icons/                 192x192, 512x512, and maskable 512x512 PNG icons

How to install on Android (Free & Works 100% Offline):
1. Upload the contents of this folder to any free HTTPS static host:
   - GitHub Pages (create a repo, upload these files, enable Settings -> Pages)
   - Cloudflare Pages (drag and drop this folder via Direct Upload)
   - Netlify Drop (https://app.netlify.com/drop)
2. Open your hosted HTTPS link in Chrome on your Android phone.
3. Tap the "Install" button in the app header (or Chrome menu -> "Add to Home screen" -> "Install").
4. Open it once while online so the Service Worker caches all files. After that, it opens full-screen and saves workouts completely offline.

Tip: Use the History tab -> "Export Backup (.json)" periodically to save a copy of your workout logs.
