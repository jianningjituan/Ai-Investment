
import React from 'react';
import { Stock } from '../types';

interface WatchlistProps {
  watchlist: Stock[];
  onRemove: (symbol: string) => void;
  onAdd: (stock: Stock) => void;
}

const Watchlist: React.FC<WatchlistProps> = ({ watchlist, onRemove }) => {
  return (
    <div className="p-4">
      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          <p>暂无自选标的，请点击右上角搜索添加</p>
        </div>
      ) : (
        <div className="space-y-3">
          {watchlist.map((stock) => (
            <div key={stock.symbol} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group relative overflow-hidden">
              <div className="flex flex-col">
                <span className="font-bold text-gray-800">{stock.name}</span>
                <div className="flex items-center space-x-2">
                   <span className="text-gray-400 text-xs uppercase">{stock.symbol}</span>
                   <span className="bg-gray-100 text-gray-500 text-[10px] px-1 rounded">{stock.type}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{stock.price.toFixed(2)}</div>
                <div className={`text-xs font-bold px-2 py-1 rounded ${stock.changePercent >= 0 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </div>
              </div>
              <button 
                onClick={() => onRemove(stock.symbol)}
                className="absolute right-0 top-0 bottom-0 bg-red-500 text-white w-12 flex items-center justify-center translate-x-full group-hover:translate-x-0 transition-transform"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
