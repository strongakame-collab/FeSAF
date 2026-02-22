import React from 'react';
import { MerchantAnalyticsResponse } from '../types';
import { TrendingUp, MapPin, Building2, Hash, Search } from 'lucide-react';

interface AnalyticsTableProps {
  data: MerchantAnalyticsResponse[];
  isLoading: boolean;
  onRowClick: (merchant: MerchantAnalyticsResponse) => void;
}

export const AnalyticsTable: React.FC<AnalyticsTableProps> = ({ data, isLoading, onRowClick }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-white rounded-2xl border border-emerald-100 overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-emerald-50 border-b border-emerald-100" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-b border-emerald-50 flex items-center px-6 gap-4">
              <div className="h-4 w-24 bg-emerald-50 rounded" />
              <div className="h-4 flex-1 bg-emerald-50 rounded" />
              <div className="h-4 w-32 bg-emerald-50 rounded" />
              <div className="h-4 w-20 bg-emerald-50 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="w-full bg-white rounded-2xl border border-emerald-100 p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 mb-4">
          <Search size={32} />
        </div>
        <h3 className="text-lg font-semibold text-emerald-900">No results found</h3>
        <p className="text-emerald-600 mt-1">Try adjusting your filters or search criteria.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[1200px]">
        <thead>
          <tr className="bg-emerald-50/50 border-b border-emerald-100">
            <th className="px-6 py-4 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <div className="flex items-center">
                <Hash size={14} className="text-emerald-500 mr-2" />
                Merchant Info
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <div className="flex items-center">
                <Building2 size={14} className="text-emerald-500 mr-2" />
                Organization
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <div className="flex items-center">
                <MapPin size={14} className="text-emerald-500 mr-2" />
                Location & Region
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <div className="flex items-center">
                <Building2 size={14} className="text-emerald-500 mr-2" />
                Cluster Info
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <div className="flex items-center">
                <TrendingUp size={14} className="text-emerald-500 mr-2" />
                Value
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-emerald-900 uppercase tracking-wider">
              <div className="flex items-center">
                Status
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-emerald-50">
          {data.map((item) => (
            <tr 
              key={item.shortCode} 
              onClick={() => onRowClick(item)}
              className="hover:bg-emerald-50/50 transition-colors group cursor-pointer"
            >
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-emerald-900">Code: {item.shortCode}</span>
                  <span className="text-xs text-emerald-600 font-medium">#{item.nominatedNumber}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-emerald-900">{item.orgName}</span>
                  <span className="text-xs text-emerald-500">Site ID: {item.siteId}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm text-emerald-800 font-semibold">{item.execRegion || 'No Region'}</span>
                  <span className="text-xs text-emerald-500">{item.rsmBaseCity || 'No City Data'}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm text-emerald-800 font-medium">{item.distClusterName || 'No Cluster'}</span>
                  <span className="text-xs text-emerald-500">ID: {item.distClusterId || 'N/A'}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-emerald-900">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.val)}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    item.likelyBa === 'BA' 
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {item.likelyBa}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 border border-blue-100">
                    {item.mapIndicator}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

