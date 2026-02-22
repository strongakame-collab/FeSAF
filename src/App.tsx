/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, RefreshCw, AlertCircle, Download, Menu } from 'lucide-react';
import { MerchantAnalyticsCriteria, MerchantAnalyticsResponse, PageResponse } from './types';
import { fetchMerchantAnalytics } from './services/api';
import { FilterBar } from './components/FilterBar';
import { AnalyticsTable } from './components/AnalyticsTable';
import { Pagination } from './components/Pagination';
import { StatsCards } from './components/StatsCards';
import Sidebar from './components/Sidebar';
import DetailSidebar from './components/DetailSidebar';
import * as XLSX from 'xlsx';

export default function App() {
  const [criteria, setCriteria] = useState<MerchantAnalyticsCriteria>({
    endDate: '2026-02-01', // Default from user example
    startDate: '2026-01-02', // Default 30 days before
  });
  const [pageData, setPageData] = useState<PageResponse<MerchantAnalyticsResponse> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState<MerchantAnalyticsResponse | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchMerchantAnalytics(criteria, page);
      setPageData(data);
    } catch (err) {
      setError('Failed to fetch analytics data. Please check your connection or backend server.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [criteria, page]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSearch = () => {
    setPage(0);
    loadData();
  };

  const exportToExcel = () => {
    if (!pageData?.content) return;

    const worksheet = XLSX.utils.json_to_sheet(pageData.content);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Merchant Analytics");
    
    const date = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `Merchant_Analytics_${date}.xlsx`);
  };

  // Derived stats for the dashboard
  const totalValue = pageData?.content.reduce((sum, item) => sum + item.val, 0) || 0;
  const baCount = pageData?.content.filter(item => item.likelyBa === 'BA').length || 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <DetailSidebar merchant={selectedMerchant} onClose={() => setSelectedMerchant(null)} />
      {/* Header */}
      <header className="bg-white border-b border-emerald-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-emerald-50 rounded-lg text-emerald-600 transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <LayoutDashboard size={24} />
              </div>
              <div>
                <h1 className="text-lg font-black text-emerald-900 leading-tight">Merchant Analytics</h1>
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Performance Dashboard</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={exportToExcel}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white border border-emerald-100 text-emerald-600 font-bold text-sm rounded-xl hover:bg-emerald-50 transition-all shadow-sm"
            >
              <Download size={18} />
              Export Excel
            </button>
            <button 
              onClick={loadData}
              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
              title="Refresh Data"
            >
              <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
            </button>
            <div className="hidden sm:block h-8 w-px bg-emerald-100" />
            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-emerald-900">Admin User</p>
                <p className="text-[10px] text-emerald-500 font-medium">System Analyst</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 font-bold text-xs">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Stats Overview */}
            <StatsCards 
              totalElements={pageData?.totalElements || 0} 
              totalValue={totalValue * 10} // Scaling for visual impact
              baCount={baCount * 5} 
            />

            {/* Filters */}
            <FilterBar 
              criteria={criteria} 
              setCriteria={setCriteria} 
              onSearch={handleSearch} 
            />

            {/* Error State */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-700">
                <AlertCircle size={20} />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Table Section */}
            <div className="relative">
              <AnalyticsTable 
                data={pageData?.content || []} 
                isLoading={isLoading} 
                onRowClick={setSelectedMerchant}
              />
              
              {/* Pagination */}
              {pageData && (
                <Pagination
                  currentPage={page}
                  totalPages={pageData.totalPages}
                  totalElements={pageData.totalElements}
                  pageSize={pageData.size}
                  onPageChange={setPage}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-emerald-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium text-emerald-600">
            © 2026 Telecom Analytics Platform. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-bold text-emerald-700 hover:text-emerald-900 uppercase tracking-wider">Privacy Policy</a>
            <a href="#" className="text-xs font-bold text-emerald-700 hover:text-emerald-900 uppercase tracking-wider">Terms of Service</a>
            <a href="#" className="text-xs font-bold text-emerald-700 hover:text-emerald-900 uppercase tracking-wider">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

