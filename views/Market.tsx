
import React from 'react';
import { IndexData } from '../types';

const Market: React.FC = () => {
  const indices: IndexData[] = [
    { name: '上证指数', symbol: '000001.SH', price: 3082.24, change: 12.45, changePercent: 0.41, region: 'China' },
    { name: '恒生指数', symbol: 'HSI', price: 17623.29, change: -115.42, changePercent: -0.65, region: 'China' },
    { name: '标普500', symbol: 'SPX', price: 5864.67, change: 25.12, changePercent: 0.43, region: 'US' },
    { name: '纳斯达克', symbol: 'IXIC', price: 18489.55, change: 112.45, changePercent: 0.61, region: 'US' },
    { name: '美元指数', symbol: 'DXY', price: 103.45, change: 0.12, changePercent: 0.12, region: 'Global' },
    { name: 'COMEX黄金', symbol: 'GC00Y', price: 2715.40, change: 18.20, changePercent: 0.67, region: 'Global' },
  ];

  return (
    <div className="p-4 space-y-6">
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">主流指数</h2>
          <span className="text-xs text-gray-400">更新时间: 10:45:32</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {indices.map((idx) => (
            <div key={idx.symbol} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <span className="text-gray-500 text-xs font-medium block">{idx.name}</span>
                <span className="text-gray-400 text-[10px] uppercase">{idx.symbol}</span>
              </div>
              <div className="mt-3">
                <div className="text-xl font-bold text-gray-900 leading-none mb-1">{idx.price.toLocaleString()}</div>
                <div className={`text-xs font-bold ${idx.change >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {idx.change >= 0 ? '+' : ''}{idx.change.toFixed(2)} ({idx.changePercent}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-gray-800 mb-4">热门板块</h2>
        <div className="space-y-3">
          {['半导体', '低空经济', '红利资产', '创新药'].map((sector) => (
            <div key={sector} className="bg-white px-4 py-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
              <span className="font-medium text-gray-700">{sector}</span>
              <div className="flex items-center space-x-3">
                <span className="text-red-500 font-bold">+2.45%</span>
                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Market;
