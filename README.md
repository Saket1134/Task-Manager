# ⚡ Taskflow — Full-Stack Task Manager

A clean, modern, and lightweight full-stack Task Manager application built with **Node.js**, **Express**, and **SQLite3**, featuring an intuitive glassmorphic interface styled with vanilla CSS.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v16%2B-green.svg)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-SQLite3-lightgrey.svg)](https://www.sqlite.org/)

---

## ✨ Features

- **Responsive & Modern UI:** Glassmorphism aesthetic using ambient mesh gradients and the modern *Plus Jakarta Sans* typeface.
- **Full CRUD Capabilities:** Create, read, toggle status, and delete tasks instantly.
- **Priority Tagging:** Categorize tasks by urgency (`Low`, `Medium`, `High`) with clear visual badges.
- **Smart Filtering:** Quickly switch between `All`, `Pending`, and `Completed` task views.
- **Real-Time Counters:** Live tracking of remaining items and overall task volume.
- **Zero Heavy Frontend Frameworks:** Fast, dependency-free vanilla JavaScript client.
- **Persistent Local Database:** Backed by an automated, server-side SQLite database.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Frontend:** HTML5, CSS3, Modern Vanilla JavaScript (Fetch API)
- **Styling:** CSS variables, Flexbox/Grid, Glassmorphic elevation

---

## 📁 Project Structure

```text
Task-Manager/
├── database.js          # SQLite connection and table initialisation
├── package.json         # Project metadata and dependencies
├── server.js            # Express API server and static route handling
├── tasks.db             # Auto-generated SQLite database file
├── .gitignore           # Ignored files (node_modules, local DB, logs)
└── public/
    ├── app.js           # Frontend client logic and API interactions
    ├── index.html       # Markup and structural layouts
    └── style.css        # Styles, theme variables, and animations
