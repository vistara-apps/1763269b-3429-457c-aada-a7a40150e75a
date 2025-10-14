'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, DollarSign, Users } from 'lucide-react';

const generateCurveData = (type: string) => {
  const data = [];
  for (let i = 0; i <= 100; i += 5) {
    let value;
    if (type === 'exponential') {
      value = Math.pow(i / 10, 2);
    } else if (type === 'sigmoid') {
      value = 100 / (1 + Math.exp(-(i - 50) / 10));
    } else {
      value = i;
    }
    data.push({ supply: i, price: value });
  }
  return data;
};

export function BondingCurvePreview() {
  const [curveType, setCurveType] = useState<'linear' | 'exponential' | 'sigmoid'>('sigmoid');
  const [selectedMetric, setSelectedMetric] = useState<'price' | 'volume' | 'holders'>('price');
  
  const curveData = generateCurveData(curveType);

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold mb-1">Bonding Curve</h2>
          <p className="text-text-secondary text-sm">Custom Customizable Tokenomics</p>
        </div>
        
        <select
          value={curveType}
          onChange={(e) => setCurveType(e.target.value as any)}
          className="bg-surface border border-gray-700 rounded-lg px-4 py-2 text-sm"
        >
          <option value="linear">Linear</option>
          <option value="exponential">Exponential</option>
          <option value="sigmoid">Sigmoid</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-success text-white rounded-lg text-sm font-medium flex items-center gap-2">
          <span className="w-2 h-2 bg-white rounded-full"></span>
          By Fcoin
        </button>
        <button className="px-4 py-2 bg-surface border border-gray-700 rounded-lg text-sm font-medium flex items-center gap-2">
          <span className="w-2 h-2 bg-warning rounded-full"></span>
          73
        </button>
        <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          760 Price
        </button>
      </div>

      <div className="bg-white rounded-lg p-6">
        <div className="mb-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold text-primary">$2.7,6650</span>
            <span className="text-lg text-text-secondary">%</span>
          </div>
          <p className="text-sm text-gray-600">Tax</p>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={curveData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="supply" 
              stroke="#6b7280"
              tick={{ fill: '#6b7280' }}
            />
            <YAxis 
              stroke="#6b7280"
              tick={{ fill: '#6b7280' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#f1f5f9'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#ec4899" 
              strokeWidth={3}
              fill="url(#colorPrice)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 bg-surface border border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors duration-200">
          Bonding w/A Diaries
        </button>
        <button className="flex-1 px-4 py-2 bg-surface border border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors duration-200">
          PumpFun
        </button>
        <button className="flex-1 px-4 py-2 bg-surface border border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors duration-200">
          Bonding Curve
        </button>
        <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors duration-200">
          Bonding Curve
        </button>
      </div>
    </div>
  );
}
