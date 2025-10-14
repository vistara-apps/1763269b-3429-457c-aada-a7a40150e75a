'use client';

import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockPriceData = [
  { time: '00:00', price: 0.45 },
  { time: '04:00', price: 0.52 },
  { time: '08:00', price: 0.48 },
  { time: '12:00', price: 0.65 },
  { time: '16:00', price: 0.71 },
  { time: '20:00', price: 0.68 },
  { time: '24:00', price: 0.76 },
];

const mockVolumeData = [
  { time: '00:00', volume: 12500 },
  { time: '04:00', volume: 18200 },
  { time: '08:00', volume: 15800 },
  { time: '12:00', volume: 24300 },
  { time: '16:00', volume: 31200 },
  { time: '20:00', volume: 28900 },
  { time: '24:00', volume: 35600 },
];

export function AnalyticsDashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-text-secondary">Real-time insights for your token</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="metric-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">Token Price</span>
            <TrendingUp className="w-5 h-5 text-success" />
          </div>
          <p className="text-3xl font-bold mb-1">$0.76</p>
          <p className="text-success text-sm">+12.5% (24h)</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">Market Cap</span>
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold mb-1">$760K</p>
          <p className="text-primary text-sm">+8.3% (24h)</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">Holders</span>
            <Users className="w-5 h-5 text-accent" />
          </div>
          <p className="text-3xl font-bold mb-1">1,247</p>
          <p className="text-accent text-sm">+23 (24h)</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">24h Volume</span>
            <Activity className="w-5 h-5 text-warning" />
          </div>
          <p className="text-3xl font-bold mb-1">$35.6K</p>
          <p className="text-warning text-sm">+18.7% (24h)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Price Chart (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockPriceData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0052ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0052ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke="#0052ff" 
                strokeWidth={2}
                fill="url(#colorPrice)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Volume Chart (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockVolumeData}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="volume" 
                stroke="#10b981" 
                strokeWidth={2}
                fill="url(#colorVolume)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xl font-bold mb-4">Top Holders</h3>
        <div className="space-y-3">
          {[
            { address: '0x742d...5e8a', balance: '125,000', percentage: 12.5 },
            { address: '0x8f3c...2d9b', balance: '98,500', percentage: 9.85 },
            { address: '0x1a2b...7c4d', balance: '76,200', percentage: 7.62 },
            { address: '0x9e8f...3a1c', balance: '54,800', percentage: 5.48 },
            { address: '0x4d5e...8b2f', balance: '42,300', percentage: 4.23 },
          ].map((holder, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-surface rounded-lg">
              <div className="flex items-center gap-4">
                <span className="text-text-secondary font-mono">#{index + 1}</span>
                <span className="font-mono">{holder.address}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-semibold">{holder.balance}</span>
                <span className="text-primary">{holder.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
