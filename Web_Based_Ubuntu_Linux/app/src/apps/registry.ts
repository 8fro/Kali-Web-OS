// ============================================================
// App Registry — Kali Web OS (Ongoing Dev Build: 7 Core + 2 WIP)
// ============================================================

import type { AppDefinition } from '@/types';

export const APP_REGISTRY: AppDefinition[] = [
  // ======== CORE SYSTEM & SECURITY (7 Working Modules) ========
  {
    id: 'terminal',
    name: 'Kali Terminal',
    icon: 'Terminal',
    category: 'System',
    description: 'Interactive shell with FastAPI WebSocket bridge & virtual FS fallback',
    defaultSize: { width: 740, height: 470 },
    minSize: { width: 420, height: 260 },
  },
  {
    id: 'filemanager',
    name: 'File Manager',
    icon: 'Folder',
    category: 'System',
    description: 'Browse, create, and organize virtual Linux directories and files',
    defaultSize: { width: 780, height: 520 },
    minSize: { width: 420, height: 300 },
  },
  {
    id: 'networktools',
    name: 'Network Tools',
    icon: 'Wifi',
    category: 'Security',
    description: 'Ping, Traceroute, Port Scan, and DNS Lookup UI (Phase 1)',
    defaultSize: { width: 700, height: 500 },
    minSize: { width: 420, height: 320 },
  },
  {
    id: 'texteditor',
    name: 'Text Editor',
    icon: 'FileText',
    category: 'System',
    description: 'Lightweight text editor connected to the virtual file system',
    defaultSize: { width: 640, height: 480 },
    minSize: { width: 320, height: 240 },
  },
  {
    id: 'browser',
    name: 'Web Browser',
    icon: 'Globe',
    category: 'Internet',
    description: 'Built-in browser with tabs, bookmarks, and local preview',
    defaultSize: { width: 900, height: 600 },
    minSize: { width: 480, height: 360 },
  },
  {
    id: 'systemmonitor',
    name: 'System Monitor',
    icon: 'Activity',
    category: 'System',
    description: 'Monitor CPU, memory, and browser telemetry',
    defaultSize: { width: 680, height: 480 },
    minSize: { width: 400, height: 300 },
  },
  {
    id: 'settings',
    name: 'System Settings',
    icon: 'Settings',
    category: 'System',
    description: 'Theme mode, Kali wallpapers, and desktop preferences',
    defaultSize: { width: 720, height: 520 },
    minSize: { width: 480, height: 360 },
  },

  // ======== ROADMAP / IN DEVELOPMENT (Phase 2 Modules) ========
  {
    id: 'kalitools',
    name: 'Kali Tools (WIP)',
    icon: 'ShieldAlert',
    category: 'Roadmap',
    description: 'Nmap, OWASP ZAP & Nikto launcher inside Dockerized Kali Linux (Phase 2)',
    defaultSize: { width: 560, height: 420 },
    minSize: { width: 380, height: 300 },
  },
  {
    id: 'dockerconsole',
    name: 'Docker Sandbox (WIP)',
    icon: 'Box',
    category: 'Roadmap',
    description: 'Per-session isolated Kali Linux container management via FastAPI (Phase 2)',
    defaultSize: { width: 560, height: 420 },
    minSize: { width: 380, height: 300 },
  },
];

export const getAppById = (id: string): AppDefinition | undefined =>
  APP_REGISTRY.find((a) => a.id === id);

export const getAppsByCategory = (category: string): AppDefinition[] =>
  APP_REGISTRY.filter((a) => a.category === category);

export const getDefaultDockApps = (): string[] => [
  'terminal',
  'filemanager',
  'networktools',
  'browser',
  'texteditor',
  'settings',
];
