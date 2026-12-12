// ============================================================
// App Router — Maps active Kali Web OS modules to components
// ============================================================

import NotImplemented from '@/components/NotImplemented';
import FileManager from './FileManager';
import Terminal from './Terminal';
import TextEditor from './TextEditor';
import Settings from './Settings';
import SystemMonitor from './SystemMonitor';
import Browser from './Browser';
import NetworkTools from './NetworkTools';
import type { FC } from 'react';

interface AppRouterProps {
  appId: string;
  windowId: string;
}

const AppRouter: FC<AppRouterProps> = ({ appId }) => {
  switch (appId) {
    case 'filemanager':
      return <FileManager />;
    case 'terminal':
      return <Terminal />;
    case 'texteditor':
      return <TextEditor />;
    case 'settings':
      return <Settings />;
    case 'systemmonitor':
      return <SystemMonitor />;
    case 'browser':
      return <Browser />;
    case 'networktools':
      return <NetworkTools />;
    default:
      return <NotImplemented appId={appId} />;
  }
};

export default AppRouter;
