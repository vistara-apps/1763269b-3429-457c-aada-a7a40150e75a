'use client';

import { Home, Rocket, BarChart3, Coins } from 'lucide-react';

type View = 'launch' | 'analytics' | 'tokens';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'launch' as View, label: 'Launch Token', icon: Rocket },
    { id: 'analytics' as View, label: 'Analytics', icon: BarChart3 },
    { id: 'tokens' as View, label: 'My Tokens', icon: Coins },
  ];

  return (
    <aside className="w-64 bg-surface border-r border-gray-700 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Token Launchpad</h2>
            <p className="text-xs text-text-secondary">Farcaster x Base</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={isActive ? 'nav-item-active w-full' : 'nav-item w-full'}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-700">
        <div className="glass-card p-4">
          <p className="text-sm text-text-secondary mb-2">Launch Fee</p>
          <p className="text-2xl font-bold text-primary">0.1 ETH</p>
          <p className="text-xs text-text-secondary mt-1">per token launch</p>
        </div>
      </div>
    </aside>
  );
}
