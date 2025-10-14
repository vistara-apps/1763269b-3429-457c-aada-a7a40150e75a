'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Bell, Settings2 } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 border-b border-gray-700 bg-surface flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">DeFi</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-bg rounded-lg transition-colors duration-200">
          <Bell className="w-5 h-5 text-text-secondary" />
        </button>
        
        <button className="p-2 hover:bg-bg rounded-lg transition-colors duration-200">
          <Settings2 className="w-5 h-5 text-text-secondary" />
        </button>
        
        <Wallet>
          <ConnectWallet className="btn-primary">
            <Avatar className="w-6 h-6" />
            <Name className="text-sm font-medium" />
          </ConnectWallet>
        </Wallet>
      </div>
    </header>
  );
}
