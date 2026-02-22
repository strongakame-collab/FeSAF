import React from 'react';
import { TrendingUp, Users, Map, Activity } from 'lucide-react';

interface StatsProps {
  totalElements: number;
  totalValue: number;
  baCount: number;
}

export const StatsCards: React.FC<StatsProps> = ({ totalElements, totalValue, baCount }) => {
  const stats = [
    {
      label: 'Total Merchants',
      value: totalElements.toLocaleString(),
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Total Revenue',
      value: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalValue),
      icon: TrendingUp,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'BA Merchants',
      value: baCount.toLocaleString(),
      icon: Activity,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    {
      label: 'Mapped Sites',
      value: '94%',
      icon: Map,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm flex items-center gap-4">
          <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
            <stat.icon size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-black text-emerald-900">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
