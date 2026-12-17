![Uploading Screenshot 2026-12-12 230051.png…]()
![Uploading Screenshot 2026-12-12 230051.png…]()
<img width="1712" height="1030" alt="Screenshot 2026-12-12 230108" src="https://github.com/user-attachments/assets/b0348716-cbfc-4feb-9b4f-b9d836b1b571" />
![Uploading Screenshot 2026-12-12 230108.png…]()
<img width="1917" height="1025" alt="Screenshot 2026-12-12 230952" src="https://github.com/user-attachments/assets/c412a328-5038-41bd-9586-71cd618554a4" />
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



Live Demo

Try Kali Web OS directly in your browser: https://kaliwebos.vercel.app
