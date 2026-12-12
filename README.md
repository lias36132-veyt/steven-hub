# steven-hub
jeux en plaisir
# ⚡ NEXUS ARCADE

A public, offline-capable web game portal with built-in tab disguising (cloaking) and 8 standalone browser games.

## 🎮 Included Games (`g/` folder)

* **Honor of Kings (`g/honorofkings.html`)** — 5v5 Ranked MOBA with hero selection, shop, abilities, and minimap.
* **Brawl Stars (`g/brawlstars.html`)** — Solo Showdown, Duo Showdown, Knockout 3v3, and Brawl Ball 3v3.
* **Subway Surfers (`g/subwaysurfers.html`)** — 3-lane endless runner with trains, barriers, and coins.
* **Paper.io 2 (`g/paperio2.html`)** — Territory capture arena with AI opponents.
* **Cube Field (`g/cubefield.html`)** — High-speed obstacle dodging game.
* **2048 (`g/2048.html`)** — Classic sliding number puzzle.
* **Cookie Clicker (`g/cookie.html`)** — Idle clicker with automatic offline save.
* **Spacebar Clicker (`g/spacebar.html`)** — Spacebar speed counter.

## 🗂️ Repository Structure

* `index.html` — Main game launcher with search and category filters.
* `Settings.html` — Theme switcher, launch mode selector, and custom tab name/icon cloaker.
* `sw.js` — Service Worker for automatic offline caching.
* `g/` — Folder containing all standalone HTML5 games.

## 🚀 Features

* **Play Online or Offline**: Once opened via GitHub Pages, the Service Worker caches all files so games work without Wi-Fi.
* **Tab Cloaking**: Customize the tab title and upload any local image as the tab icon in **Configurer (`Settings.html`)**.
* **Stealth Launch (`about:blank`)**: Open games inside an `about:blank` frame to hide the URL.
