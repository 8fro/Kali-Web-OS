"""
Kali Web OS — FastAPI + WebSocket Terminal Backend (Ongoing / Phase 2 Prototype)
--------------------------------------------------------------------------------
Provides:
  - GET /api/health    -> Backend & container-readiness status
  - WS  /ws/terminal   -> Real-time WebSocket terminal bridge for the React UI

Security Note:
  Commands sent from the browser are handled through a strict allowlist (never
  passed raw to shell=True) until isolated per-session Docker containers are
  enabled in Phase 2.
"""

import json
import platform
import shutil
import subprocess
import sys
from datetime import datetime, timezone

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Kali Web OS Backend",
    version="0.4.0-alpha",
    description="FastAPI + WebSocket backend for Kali Web OS terminal communication.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

VIRTUAL_ROOT_FILES = [
    "Desktop/",
    "Documents/",
    "Downloads/",
    "notes.txt",
    "scanner_targets.txt",
]


def run_safe_subprocess(args: list[str], timeout: int = 4) -> str:
    """Execute a strictly allowlisted diagnostic command with no shell=True."""
    try:
        completed = subprocess.run(
            args,
            capture_output=True,
            text=True,
            timeout=timeout,
            shell=False,
        )
        output = (completed.stdout or completed.stderr or "").strip()
        return output or "(no output)"
    except Exception as exc:
        return f"Command execution failed: {exc}"


def handle_backend_command(raw_cmd: str) -> dict:
    """
    Process a terminal command received over WebSocket.
    Returns { "handled": bool, "output": str, "status": "ok" | "error" }.
    """
    parts = raw_cmd.strip().split()
    if not parts:
        return {"handled": True, "output": "", "status": "ok"}

    cmd = parts[0].lower()
    args = parts[1:]

    if cmd == "whoami":
        return {"handled": True, "output": "kali", "status": "ok"}

    if cmd == "id":
        return {
            "handled": True,
            "output": "uid=1000(kali) gid=1000(kali) groups=1000(kali),27(sudo)",
            "status": "ok",
        }

    if cmd == "uname":
        if "-a" in args:
            return {
                "handled": True,
                "output": f"Linux kali-web-os 6.8.11-kali-amd64 ({platform.machine()}) [Host Bridge: {platform.system()}]",
                "status": "ok",
            }
        return {"handled": True, "output": "Linux", "status": "ok"}

    if cmd == "hostname":
        return {"handled": True, "output": "kali-web-os", "status": "ok"}

    if cmd == "date":
        now = datetime.now(timezone.utc).strftime("%a %b %d %H:%M:%S UTC %Y")
        return {"handled": True, "output": now, "status": "ok"}

    if cmd == "uptime":
        return {
            "handled": True,
            "output": "up 0:42, 1 user (WebSocket session), load average: 0.14, 0.10, 0.08",
            "status": "ok",
        }

    if cmd == "backend-status":
        docker_installed = shutil.which("docker") is not None
        return {
            "handled": True,
            "output": (
                f"FastAPI Backend : Running (Python {sys.version.split()[0]})\n"
                f"WebSocket Mode  : Connected (/ws/terminal)\n"
                f"Docker Engine   : {'Available' if docker_installed else 'Not installed (Phase 2 Planned)'}"
            ),
            "status": "ok",
        }

    if cmd in ("python", "python3") and args == ["--version"]:
        return {
            "handled": True,
            "output": f"Python {sys.version.split()[0]} (FastAPI Host)",
            "status": "ok",
        }

    if cmd == "ping" and len(args) == 1:
        target = args[0]
        # Allow only simple hostnames / IPs
        if all(c.isalnum() or c in ".-" for c in target):
            flag = "-n" if platform.system().lower() == "windows" else "-c"
            out = run_safe_subprocess(["ping", flag, "2", target], timeout=6)
            return {"handled": True, "output": out, "status": "ok"}
        return {"handled": True, "output": "ping: invalid host format", "status": "error"}

    if cmd == "nmap":
        return {
            "handled": True,
            "output": (
                "[Kali Web OS - Phase 2 Preview]\n"
                "Nmap execution requires the Dockerized Kali Linux container.\n"
                "Planned architecture: Browser -> FastAPI WebSocket -> Docker Kali Container."
            ),
            "status": "ok",
        }

    # Unhandled commands fall back gracefully to the client-side virtual FS shell
    return {"handled": False, "output": "", "status": "ok"}


@app.get("/api/health")
def health_check():
    """Return backend health and Phase 2 integration status."""
    return {
        "status": "ok",
        "service": "Kali Web OS FastAPI Backend",
        "version": "0.4.0-alpha",
        "websocket_endpoint": "/ws/terminal",
        "docker_available": shutil.which("docker") is not None,
    }


@app.websocket("/ws/terminal")
async def terminal_websocket(websocket: WebSocket):
    """Bidirectional WebSocket channel for terminal commands."""
    await websocket.accept()
    await websocket.send_text(
        json.dumps(
            {
                "type": "system",
                "output": "Connected to FastAPI WebSocket backend (/ws/terminal).",
            }
        )
    )
    try:
        while True:
            raw_message = await websocket.receive_text()
            try:
                payload = json.loads(raw_message)
                command = str(payload.get("command", ""))
            except json.JSONDecodeError:
                command = raw_message

            result = handle_backend_command(command)
            await websocket.send_text(json.dumps(result))
    except WebSocketDisconnect:
        pass
