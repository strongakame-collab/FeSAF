import React from 'react';
import { Search, Filter, X, Calendar, RefreshCw } from 'lucide-react';
import { MerchantAnalyticsCriteria } from '../types';

interface FilterBarProps {
  criteria: MerchantAnalyticsCriteria;
  setCriteria: (criteria: MerchantAnalyticsCriteria) => void;
  onSearch: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ criteria, setCriteria, onSearch }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCriteria({ ...criteria, [name]: value });
  };

  const clearFilters = () => {
    setCriteria({ 
      endDate: new Date().toISOString().split('T')[0],
      startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  };

  const setQuickRange = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    setCriteria({ 
      ...criteria,
      endDate: end.toISOString().split('T')[0],
      startDate: start.toISOString().split('T')[0]
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6 mb-6">
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-2">
              <Calendar size={14} className="text-emerald-500" />
              Date Range
            </label>
            <div className="flex gap-2">
              <button 
                onClick={() => setQuickRange(7)}
                className="text-[10px] font-bold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded transition-colors"
              >
                7D
              </button>
              <button 
                onClick={() => setQuickRange(30)}
                className="text-[10px] font-bold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded transition-colors"
              >
                30D
              </button>
              <button 
                onClick={() => setQuickRange(90)}
                className="text-[10px] font-bold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded transition-colors"
              >
                90D
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              name="startDate"
              value={criteria.startDate || ''}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-emerald-50/30 border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium text-emerald-900"
            />
            <input
              type="date"
              name="endDate"
              value={criteria.endDate}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-emerald-50/30 border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium text-emerald-900"
            />
          </div>
        </div>

        <div className="flex-1">
          <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Search size={14} className="text-emerald-500" />
            Quick Search
          </label>
          <div className="relative">
            <input
              type="text"
              name="shortCode"
              placeholder="Search by Short Code..."
              value={criteria.shortCode || ''}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 bg-emerald-50/30 border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium text-emerald-900"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" size={18} />
          </div>
        </div>

        <div className="flex items-end gap-2">
          <button
            onClick={onSearch}
            className="px-8 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 min-w-[140px]"
          >
            <RefreshCw size={18} className="animate-hover" />
            Update
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`p-2.5 rounded-xl border transition-all flex items-center gap-2 ${
              isExpanded 
                ? 'bg-emerald-100 border-emerald-200 text-emerald-700' 
                : 'bg-white border-emerald-100 text-emerald-600 hover:bg-emerald-50'
            }`}
          >
            <Filter size={18} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-emerald-50">
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Nominated Number</label>
            <input
              type="text"
              name="nominatedNumber"
              value={criteria.nominatedNumber || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Org Name</label>
            <input
              type="text"
              name="orgName"
              value={criteria.orgName || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Site ID</label>
            <input
              type="text"
              name="siteId"
              value={criteria.siteId || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Exec Region</label>
            <input
              type="text"
              name="execRegion"
              value={criteria.execRegion || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">RSM Base City</label>
            <input
              type="text"
              name="rsmBaseCity"
              value={criteria.rsmBaseCity || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Dist Cluster ID</label>
            <input
              type="text"
              name="distClusterId"
              value={criteria.distClusterId || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Dist Cluster Name</label>
            <input
              type="text"
              name="distClusterName"
              value={criteria.distClusterName || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Likely BA</label>
            <select
              name="likelyBa"
              value={criteria.likelyBa || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="">All</option>
              <option value="BA">BA</option>
              <option value="NON BA">NON BA</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-emerald-700 uppercase mb-2">Map Indicator</label>
            <select
              name="mapIndicator"
              value={criteria.mapIndicator || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-emerald-50/20 border border-emerald-100 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="">All</option>
              <option value="Mapped">Mapped</option>
              <option value="Unmapped">Unmapped</option>
            </select>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="text-sm text-emerald-600 hover:text-emerald-800 flex items-center gap-1 font-medium"
            >
              <X size={14} />
              Reset All Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
