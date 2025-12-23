
import React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-purple-600 px-6 pt-4 pb-12 rounded-b-[40px] text-white">
        <div className="flex items-center space-x-4 mb-8">
          <img 
            src="https://picsum.photos/100/100" 
            alt="Avatar" 
            className="w-16 h-16 rounded-full border-2 border-white/50"
          />
          <div>
            <h2 className="text-xl font-bold">投资之神</h2>
            <p className="text-purple-200 text-sm">Lv.8 资深分析师</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold">128</div>
            <div className="text-purple-200 text-[10px] uppercase">分析记录</div>
          </div>
          <div>
            <div className="text-xl font-bold">15</div>
            <div className="text-purple-200 text-[10px] uppercase">自选分组</div>
          </div>
          <div>
            <div className="text-xl font-bold">3.2k</div>
            <div className="text-purple-200 text-[10px] uppercase">获赞</div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-8">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6">
          <h3 className="text-sm font-bold text-gray-800 mb-4 px-2 uppercase tracking-wider">常用工具</h3>
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: '我的钱包', icon: '💰' },
              { label: '历史回测', icon: '📈' },
              { label: '投资学院', icon: '🎓' },
              { label: '风险评估', icon: '📋' },
              { label: '智能投顾', icon: '🤖' },
              { label: '研报订阅', icon: '📰' },
              { label: '计算器', icon: '🧮' },
              { label: '邀请好友', icon: '🎁' },
            ].map((tool) => (
              <button key={tool.label} className="flex flex-col items-center space-y-2">
                <span className="text-2xl">{tool.icon}</span>
                <span className="text-[10px] text-gray-600 font-medium">{tool.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {[
            { label: '通知设置', icon: '🔔' },
            { label: '隐私安全', icon: '🔒' },
            { label: '在线客服', icon: '🎧' },
            { label: '关于爱投资', icon: 'ℹ️' },
          ].map((item, idx, arr) => (
            <button 
              key={item.label}
              className={`w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors ${idx !== arr.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <span>{item.icon}</span>
                <span className="text-gray-700 font-medium">{item.label}</span>
              </div>
              <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          ))}
        </div>

        <button className="w-full mt-8 py-4 bg-gray-200 text-gray-600 font-bold rounded-2xl hover:bg-gray-300 transition-colors">
          退出登录
        </button>
      </div>
    </div>
  );
};

export default Profile;
