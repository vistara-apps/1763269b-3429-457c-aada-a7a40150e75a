'use client';

import { Rocket, TrendingUp, Users, ExternalLink } from 'lucide-react';

const mockTokens = [
  {
    id: 1,
    name: 'Community Token',
    symbol: 'COMM',
    price: '$0.76',
    change: '+12.5%',
    holders: 1247,
    volume: '$35.6K',
    status: 'active',
  },
  {
    id: 2,
    name: 'Creator Coin',
    symbol: 'CREATE',
    price: '$1.24',
    change: '+8.3%',
    holders: 892,
    volume: '$28.2K',
    status: 'active',
  },
  {
    id: 3,
    name: 'Social Token',
    symbol: 'SOCIAL',
    price: '$0.45',
    change: '-2.1%',
    holders: 634,
    volume: '$18.9K',
    status: 'active',
  },
];

export function MyTokens() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">My Tokens</h1>
          <p className="text-text-secondary">Manage your launched tokens</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Rocket className="w-5 h-5" />
          Launch New Token
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockTokens.map((token) => (
          <div key={token.id} className="glass-card p-6 hover:bg-opacity-70 transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {token.symbol.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{token.name}</h3>
                  <p className="text-text-secondary">{token.symbol}</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div>
                  <p className="text-text-secondary text-sm mb-1">Price</p>
                  <p className="text-2xl font-bold">{token.price}</p>
                  <p className={`text-sm ${token.change.startsWith('+') ? 'text-success' : 'text-error'}`}>
                    {token.change}
                  </p>
                </div>

                <div>
                  <p className="text-text-secondary text-sm mb-1">Holders</p>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-accent" />
                    <p className="text-xl font-bold">{token.holders}</p>
                  </div>
                </div>

                <div>
                  <p className="text-text-secondary text-sm mb-1">24h Volume</p>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <p className="text-xl font-bold">{token.volume}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="btn-secondary">
                    View Analytics
                  </button>
                  <button className="p-3 bg-surface border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors duration-200">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xl font-bold mb-4">Launch Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-text-secondary text-sm mb-2">Total Tokens Launched</p>
            <p className="text-3xl font-bold text-primary">3</p>
          </div>
          <div>
            <p className="text-text-secondary text-sm mb-2">Total Market Cap</p>
            <p className="text-3xl font-bold text-success">$2.1M</p>
          </div>
          <div>
            <p className="text-text-secondary text-sm mb-2">Total Holders</p>
            <p className="text-3xl font-bold text-accent">2,773</p>
          </div>
        </div>
      </div>
    </div>
  );
}
