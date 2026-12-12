# Docker Kali Linux Exploration (Phase 2)

This folder holds the draft container configuration for **Kali Web OS** Phase 2:

- **Goal:** Run isolated per-user Kali Linux containers (`kalilinux/kali-rolling`) behind the FastAPI WebSocket bridge so security tools (`nmap`, `curl`, `bash`) execute inside a sandboxed Linux environment rather than on the host OS.
- **Current Status:** Exploring container lifecycle management (`docker run --rm --read-only --network=...`) and PTY streaming over WebSockets.
