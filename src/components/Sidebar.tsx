import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LayoutDashboard, LogOut } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-emerald-900/20 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-72 bg-white border-r border-emerald-100 shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-emerald-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                  <LayoutDashboard size={24} />
                </div>
                <span className="font-bold text-emerald-900 text-xl tracking-tight">Merchant Hub</span>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-emerald-50 rounded-lg text-emerald-400 hover:text-emerald-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4">
              <nav className="space-y-2">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                      item.active 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                        : 'text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-bold text-sm tracking-wide">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6 border-t border-emerald-50">
              <button className="w-full flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-bold text-sm tracking-wide">
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
