
import React, { useState, useEffect } from 'react';
import { Tab, Stock, AnalysisReport } from './types';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Market from './views/Market';
import Watchlist from './views/Watchlist';
import Analysis from './views/Analysis';
import Profile from './views/Profile';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Market);
  const [watchlist, setWatchlist] = useState<Stock[]>(() => {
    const saved = localStorage.getItem('watchlist');
    return saved ? JSON.parse(saved) : [
      { symbol: 'AAPL', name: '苹果公司', price: 224.31, changePercent: 1.25, type: 'Stock' },
      { symbol: 'NVDA', name: '英伟达', price: 135.58, changePercent: -0.84, type: 'Stock' },
      { symbol: 'QQQ', name: '纳斯达克100 ETF', price: 485.12, changePercent: 0.45, type: 'ETF' }
    ];
  });
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisReport[]>(() => {
    const saved = localStorage.getItem('analysisHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('analysisHistory', JSON.stringify(analysisHistory));
  }, [analysisHistory]);

  const addToWatchlist = (stock: Stock) => {
    if (!watchlist.find(s => s.symbol === stock.symbol)) {
      setWatchlist([...watchlist, stock]);
    }
  };

  const removeFromWatchlist = (symbol: string) => {
    setWatchlist(watchlist.filter(s => s.symbol !== symbol));
  };

  const addAnalysis = (report: AnalysisReport) => {
    setAnalysisHistory([report, ...analysisHistory]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Market:
        return <Market />;
      case Tab.Watchlist:
        return <Watchlist watchlist={watchlist} onRemove={removeFromWatchlist} onAdd={addToWatchlist} />;
      case Tab.Analysis:
        return <Analysis history={analysisHistory} onAddAnalysis={addAnalysis} />;
      case Tab.Profile:
        return <Profile />;
      default:
        return <Market />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden">
      <Header activeTab={activeTab} onAddWatchlist={addToWatchlist} />
      <main className="flex-1 overflow-y-auto pb-20 bg-gray-50">
        {renderContent()}
      </main>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
