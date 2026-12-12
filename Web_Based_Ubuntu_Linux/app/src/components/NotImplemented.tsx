// ============================================================
// NotImplemented — Phase 2 / Ongoing Module Preview
// ============================================================

import { useEffect, useState } from 'react';
import { getAppById } from '@/apps/registry';
import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';

interface Props {
  appId: string;
}

const DynamicIcon = ({ name, ...props }: { name: string } & LucideProps) => {
  const IconComp = (Icons as unknown as Record<string, React.ComponentType<LucideProps>>)[name];
  return IconComp ? <IconComp {...props} /> : <Icons.HelpCircle {...props} />;
};

export default function NotImplemented({ appId }: Props) {
  const app = getAppById(appId);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)]">
        <Icons.HelpCircle size={48} className="mb-4 opacity-50" />
        <p className="text-lg font-medium">Unknown App</p>
        <p className="text-sm mt-1">App ID: {appId}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-[var(--text-primary)] select-none">
      <div className="w-20 h-20 rounded-2xl bg-[var(--bg-hover)] flex items-center justify-center mb-5 border border-[var(--border-default)]">
        <DynamicIcon name={app.icon} size={40} className="text-[var(--accent-primary)]" />
      </div>
      <span className="px-3 py-1 rounded-full text-[11px] font-semibold mb-3 bg-sky-500/15 text-sky-400 border border-sky-500/30">
        Ongoing — Phase 2 Module
      </span>
      <h2 className="text-xl font-semibold mb-2 text-center">{app.name}</h2>
      <p className="text-sm text-[var(--text-secondary)] mb-5 max-w-[360px] text-center">
        {app.description}
      </p>
      <div className="max-w-[380px] w-full rounded-xl p-3.5 text-xs bg-[var(--bg-panel)] border border-[var(--border-subtle)] text-[var(--text-secondary)] space-y-1.5 mb-5">
        <p className="font-semibold text-[var(--text-primary)]">Planned Architecture:</p>
        <p>• Frontend UI Shell: React + TypeScript (Ready)</p>
        <p>• Backend Bridge: FastAPI + WebSockets (Prototype Active)</p>
        <p>• Isolation Layer: Docker Kali Container (Exploring)</p>
      </div>
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-hover)] text-xs text-[var(--text-secondary)]">
        <Icons.Hammer size={14} className="text-amber-400" />
        <span>In Development{dots}</span>
      </div>
    </div>
  );
}
