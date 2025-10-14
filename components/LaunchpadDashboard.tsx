'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { TokenomicsConfig } from './TokenomicsConfig';
import { BondingCurvePreview } from './BondingCurvePreview';
import { AnalyticsDashboard } from './AnalyticsDashboard';
import { MyTokens } from './MyTokens';

type View = 'launch' | 'analytics' | 'tokens';

export function LaunchpadDashboard() {
  const [currentView, setCurrentView] = useState<View>('launch');

  return (
    <div className="flex h-screen bg-bg">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          {currentView === 'launch' && (
            <div className="max-w-7xl mx-auto">
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">Launch Your Token</h1>
                <p className="text-text-secondary">
                  Configure tokenomics and bonding curves for your Farcaster community token
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TokenomicsConfig />
                <BondingCurvePreview />
              </div>
            </div>
          )}
          
          {currentView === 'analytics' && <AnalyticsDashboard />}
          {currentView === 'tokens' && <MyTokens />}
        </main>
      </div>
    </div>
  );
}
