# Kali Web OS — Browser-Based Linux Desktop Environment (Ongoing)

An ongoing educational project building a browser-based Linux desktop environment inspired by **Kali Linux**, featuring an interactive React + TypeScript desktop shell, a FastAPI + WebSocket terminal backend prototype, and exploratory Docker container configuration.

---

## Current Project Status (Ongoing)

### Completed / Working (Phase 1 & Prototype)
- **Desktop Shell (`Web_Based_Ubuntu_Linux/app`):** Boot screen, login screen, GNOME-style top bar with live battery/network telemetry, dock, application launcher, and draggable/resizable window manager (`useReducer` + React Context).
- **Core Working Modules (7):**
  1. **Kali Terminal** — Connects to the Python **FastAPI WebSocket** backend (`/ws/terminal`) with automatic fallback to the client-side virtual filesystem shell.
  2. **File Manager** — Virtual filesystem (`localStorage` persistence) with folders, file creation, and deletion.
  3. **Network Tools (Phase 1 UI)** — Interactive Ping, Traceroute, Port Scan, and DNS Lookup simulation UI.
  4. **Text Editor** — View and edit files in the virtual filesystem.
  5. **Web Browser** — Multi-tab browser UI with bookmarks and local preview.
  6. **System Monitor** — CPU, memory, and browser hardware telemetry.
  7. **System Settings** — Dark/Light mode and wallpaper customization.

### In Progress (Phase 2)
- **Kali Tools Suite (WIP):** Integrating Nmap / OWASP ZAP execution behind the backend API.
- **Docker Kali Sandbox (WIP):** Draft container configuration in [`docker/Dockerfile.kali`](docker/Dockerfile.kali) for isolated per-session Kali Linux containers.

---

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide Icons
- **Backend Prototype:** Python, FastAPI, Uvicorn, WebSockets
- **Container Exploration:** Docker (`kalilinux/kali-rolling` draft)

---

## Screenshots

### Desktop & App Launcher
![Kali Web OS Desktop](screenshots/desktop.png)

### Kali Terminal (FastAPI WebSocket Connected)
![Kali Web OS Terminal](screenshots/terminal.png)

### Ongoing Phase 2 Module Preview
![Kali Web OS Phase 2](screenshots/phase2-wip.png)

---

## How to Run Locally

### 1. Start the FastAPI + WebSocket Backend (Terminal 1)
```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8001
```

### 2. Start the React Frontend (Terminal 2)
```powershell
cd Web_Based_Ubuntu_Linux\app
npm.cmd run dev
```
Open **`http://localhost:3000`** in your browser.
