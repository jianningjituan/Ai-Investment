
export enum Tab {
  Market = 'market',
  Watchlist = 'watchlist',
  Analysis = 'analysis',
  Profile = 'profile'
}

export interface IndexData {
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  region: 'US' | 'China' | 'Global';
}

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  type: 'Stock' | 'ETF';
}

export interface AnalysisReport {
  id: string;
  symbol: string;
  name: string;
  date: string;
  sections: {
    businessModel: string;
    competitiveMoat: string;
    growthDrivers: string;
    globalBenchmark: string;
    financialAudit: string;
    marginOfSafety: string;
    management: string;
    fatalRisks: string;
    industryCycle: string;
    tradingStrategy: string;
  };
}

export interface User {
  name: string;
  avatar: string;
  balance: string;
}
