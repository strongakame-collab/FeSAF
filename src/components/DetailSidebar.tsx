import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, MapPin, Hash, TrendingUp, Calendar, Info, ShieldCheck, Globe } from 'lucide-react';
import { MerchantAnalyticsResponse } from '../types';

interface DetailSidebarProps {
  merchant: MerchantAnalyticsResponse | null;
  onClose: () => void;
}

const DetailSidebar: React.FC<DetailSidebarProps> = ({ merchant, onClose }) => {
  if (!merchant) return null;

  const sections = [
    {
      title: 'Merchant Information',
      icon: Info,
      items: [
        { label: 'Short Code', value: merchant.shortCode, icon: Hash },
        { label: 'Nominated Number', value: merchant.nominatedNumber, icon: Hash },
        { label: 'Likely BA', value: merchant.likelyBa, badge: true },
      ]
    },
    {
      title: 'Organization Details',
      icon: Building2,
      items: [
        { label: 'Organization Name', value: merchant.orgName },
        { label: 'Site ID', value: merchant.siteId },
        { label: 'Map Indicator', value: merchant.mapIndicator, badge: true },
      ]
    },
    {
      title: 'Location & Region',
      icon: MapPin,
      items: [
        { label: 'Executive Region', value: merchant.execRegion || 'N/A' },
        { label: 'RSM Base City', value: merchant.rsmBaseCity || 'N/A' },
      ]
    },
    {
      title: 'Cluster Information',
      icon: Globe,
      items: [
        { label: 'Cluster Name', value: merchant.distClusterName || 'N/A' },
        { label: 'Cluster ID', value: merchant.distClusterId || 'N/A' },
      ]
    }
  ];

  return (
    <AnimatePresence>
      {merchant && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-emerald-900/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-emerald-100 shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-emerald-50 flex items-center justify-between bg-emerald-50/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                  <Building2 size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-emerald-900 text-lg leading-tight">Merchant Details</h2>
                  <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Full Profile View</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-emerald-100 rounded-lg text-emerald-400 hover:text-emerald-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Value Card */}
              <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-xl shadow-emerald-100 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest mb-1">Total Value</p>
                  <h3 className="text-3xl font-black">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(merchant.val)}
                  </h3>
                </div>
                <TrendingUp className="absolute right-[-10px] bottom-[-10px] text-white/10 w-32 h-32 rotate-[-15deg]" />
              </div>

              {sections.map((section, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-emerald-50">
                    <section.icon size={16} className="text-emerald-500" />
                    <h4 className="text-xs font-black text-emerald-900 uppercase tracking-widest">{section.title}</h4>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {section.items.map((item, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{item.label}</span>
                        {item.badge ? (
                          <div className="flex">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              item.value === 'BA' || item.value === 'Mapped'
                                ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                                : 'bg-slate-100 text-slate-600 border border-slate-200'
                            }`}>
                              {item.value}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm font-bold text-emerald-900">{item.value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-emerald-50 bg-emerald-50/10">
              <button 
                onClick={onClose}
                className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
              >
                Close Details
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DetailSidebar;
