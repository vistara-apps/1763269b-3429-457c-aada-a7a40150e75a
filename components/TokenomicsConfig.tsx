'use client';

import { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';

interface TokenomicsData {
  totalSupply: string;
  rewardsTax: number;
  lpTax: number;
  burnTax: number;
  marketingTax: number;
  vestingCliff: number;
  vestingDuration: number;
  maxTxAmount: number;
  maxBuyAmount: number;
}

export function TokenomicsConfig() {
  const [tokenomics, setTokenomics] = useState<TokenomicsData>({
    totalSupply: '1000000',
    rewardsTax: 2,
    lpTax: 3,
    burnTax: 1,
    marketingTax: 1,
    vestingCliff: 30,
    vestingDuration: 180,
    maxTxAmount: 1,
    maxBuyAmount: 2,
  });

  const totalTax = tokenomics.rewardsTax + tokenomics.lpTax + tokenomics.burnTax + tokenomics.marketingTax;

  return (
    <div className="glass-card p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Launch Tokenomics</h2>
        <p className="text-text-secondary text-sm">Configure your token parameters</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Total Supply</label>
          <div className="relative">
            <input
              type="text"
              value={tokenomics.totalSupply}
              onChange={(e) => setTokenomics({ ...tokenomics, totalSupply: e.target.value })}
              className="input-field"
              placeholder="1,000,000"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Rewards</label>
          <div className="relative">
            <select className="input-field appearance-none">
              <option>Custom taxes</option>
              <option>Standard (5%)</option>
              <option>High (10%)</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="customToken"
              className="w-4 h-4 rounded border-gray-700 bg-surface"
            />
            <label htmlFor="customToken" className="text-sm">
              Custom token contract address
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="customContract"
              defaultChecked
              className="w-4 h-4 rounded border-gray-700 bg-surface"
            />
            <label htmlFor="customContract" className="text-sm">
              Custom token contract address
            </label>
          </div>
        </div>

        <div>
          <div className="relative">
            <select className="input-field appearance-none">
              <option>Custom taxes</option>
              <option>Rewards: 2%</option>
              <option>LP: 3%</option>
              <option>Burn: 1%</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="autoLP"
            defaultChecked
            className="w-4 h-4 rounded border-gray-700 bg-surface"
          />
          <label htmlFor="autoLP" className="text-sm">
            Auto liquidity pool intersection taxes
          </label>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium">Total Tax Rate</span>
          <span className="text-2xl font-bold text-primary">{totalTax}%</span>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Rewards Tax</span>
            <span>{tokenomics.rewardsTax}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">LP Tax</span>
            <span>{tokenomics.lpTax}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Burn Tax</span>
            <span>{tokenomics.burnTax}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Marketing Tax</span>
            <span>{tokenomics.marketingTax}%</span>
          </div>
        </div>
      </div>

      <button className="btn-primary w-full">
        Launch Token
      </button>
    </div>
  );
}
