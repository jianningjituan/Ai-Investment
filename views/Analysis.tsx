
import React, { useState } from 'react';
import { AnalysisReport } from '../types';
import { generateStockAnalysis } from '../geminiService';

interface AnalysisProps {
  history: AnalysisReport[];
  onAddAnalysis: (report: AnalysisReport) => void;
}

const Analysis: React.FC<AnalysisProps> = ({ history, onAddAnalysis }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReport, setActiveReport] = useState<AnalysisReport | null>(null);

  const handleStartAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;

    setIsAnalyzing(true);
    setShowModal(false);

    try {
      const result = await generateStockAnalysis(searchQuery, searchQuery);
      const newReport: AnalysisReport = {
        id: Date.now().toString(),
        symbol: searchQuery.toUpperCase(),
        name: searchQuery,
        date: new Date().toLocaleDateString(),
        sections: result
      };
      onAddAnalysis(newReport);
      setActiveReport(newReport);
    } catch (error) {
      alert('分析生成失败，请检查网络或稍后再试');
    } finally {
      setIsAnalyzing(false);
      setSearchQuery('');
    }
  };

  const AnalysisCard: React.FC<{ report: AnalysisReport }> = ({ report }) => (
    <div 
      onClick={() => setActiveReport(report)}
      className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-3 cursor-pointer hover:border-purple-200 transition-colors"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-gray-800">{report.name} ({report.symbol})</span>
        <span className="text-xs text-gray-400">{report.date}</span>
      </div>
      <p className="text-sm text-gray-500 line-clamp-2">
        {report.sections.businessModel}
      </p>
    </div>
  );

  const AnalysisDetail: React.FC<{ report: AnalysisReport; onClose: () => void }> = ({ report, onClose }) => {
    const handleShare = async () => {
      const shareData = {
        title: `${report.name} (${report.symbol}) 投资分析报告 - 爱投资`,
        text: `查看我在“爱投资”APP生成的 ${report.name} 深度研报。核心摘要：${report.sections.businessModel.substring(0, 50)}...`,
        url: window.location.href,
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
          alert('分享链接已复制到剪贴板');
        }
      } catch (err) {
        console.error('Error sharing:', err);
      }
    };

    return (
      <div className="fixed inset-0 bg-white z-[60] overflow-y-auto pb-safe">
        <header className="bg-purple-600 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-lg">
          <div className="flex items-center">
            <button onClick={onClose} className="mr-4 p-1 hover:bg-purple-700 rounded-full transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-lg font-bold truncate max-w-[200px]">{report.name} 分析</h2>
          </div>
          <button 
            onClick={handleShare}
            className="p-2 hover:bg-purple-700 rounded-full transition-colors flex items-center space-x-1"
            title="分享报告"
          >
            <span className="text-xs font-medium hidden sm:inline">分享</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </header>
        <div className="p-6 space-y-8">
          {[
            { title: '1. 商业模式', content: report.sections.businessModel },
            { title: '2. 竞争壁垒', content: report.sections.competitiveMoat },
            { title: '3. 成长驱动', content: report.sections.growthDrivers },
            { title: '4. 全球对标', content: report.sections.globalBenchmark },
            { title: '5. 财务扫雷', content: report.sections.financialAudit },
            { title: '6. 安全边际', content: report.sections.marginOfSafety },
            { title: '7. 管理层与治理', content: report.sections.management },
            { title: '8. 致命风险', content: report.sections.fatalRisks },
            { title: '9. 行业周期', content: report.sections.industryCycle },
            { title: '10. 交易策略', content: report.sections.tradingStrategy },
          ].map((sec, idx) => (
            <div key={idx} className="border-l-4 border-purple-500 pl-4 bg-purple-50/30 py-2 rounded-r-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{sec.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-wrap">{sec.content}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 relative min-h-full">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-800">分析记录</h2>
        <button 
          onClick={() => setShowModal(true)}
          disabled={isAnalyzing}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors flex items-center shadow-lg active:scale-95 transform duration-150"
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              AI 深度研报中...
            </>
          ) : '新建 AI 分析'}
        </button>
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
           <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
           <p>点击“新建分析”开启 AI 深度研报</p>
        </div>
      ) : (
        <div className="pb-20">
          {history.map(report => (
            <AnalysisCard key={report.id} report={report} />
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h2 className="text-lg font-bold mb-4 text-gray-800">深度分析标的</h2>
            <form onSubmit={handleStartAnalysis}>
              <input
                autoFocus
                type="text"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="例如: 腾讯控股, 贵州茅台..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 text-gray-500 font-medium hover:bg-gray-100 rounded-xl transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-purple-600 text-white font-medium hover:bg-purple-700 rounded-xl transition-colors shadow-md"
                >
                  启动 AI 分析
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeReport && (
        <AnalysisDetail report={activeReport} onClose={() => setActiveReport(null)} />
      )}
    </div>
  );
};

export default Analysis;
