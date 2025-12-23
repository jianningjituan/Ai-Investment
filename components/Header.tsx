
import React, { useState } from 'react';
import { Tab, Stock } from '../types';

interface HeaderProps {
  activeTab: Tab;
  onAddWatchlist: (stock: Stock) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onAddWatchlist }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const titles = {
    [Tab.Market]: '市场行情',
    [Tab.Watchlist]: '自选标的',
    [Tab.Analysis]: '个股分析',
    [Tab.Profile]: '个人中心',
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm) {
      // Mock search result
      const newStock: Stock = {
        symbol: searchTerm.toUpperCase(),
        name: `${searchTerm.toUpperCase()} 标的`,
        price: Math.random() * 500 + 10,
        changePercent: (Math.random() * 6) - 3,
        type: 'Stock'
      };
      onAddWatchlist(newStock);
      setSearchTerm('');
      setShowSearch(false);
      alert(`已将 ${newStock.symbol} 添加到自选`);
    }
  };

  return (
    <>
      <header className="bg-purple-600 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-40 shadow-md">
        <h1 className="text-xl font-bold">{titles[activeTab]}</h1>
        {(activeTab === Tab.Watchlist || activeTab === Tab.Analysis) && (
          <button 
            onClick={() => setShowSearch(true)}
            className="p-2 hover:bg-purple-700 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        )}
      </header>

      {showSearch && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl">
            <h2 className="text-lg font-bold mb-4 text-gray-800">搜索标的</h2>
            <form onSubmit={handleSearch}>
              <input
                autoFocus
                type="text"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="输入股票代码/拼音"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowSearch(false)}
                  className="flex-1 py-3 text-gray-500 font-medium hover:bg-gray-100 rounded-xl transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-purple-600 text-white font-medium hover:bg-purple-700 rounded-xl transition-colors"
                >
                  搜索添加
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
