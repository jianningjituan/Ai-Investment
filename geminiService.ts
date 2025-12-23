
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    businessModel: { type: Type.STRING, description: "商业模式：赚钱难易度、资本开支属性" },
    competitiveMoat: { type: Type.STRING, description: "竞争壁垒：市占率、定价权、护城河" },
    growthDrivers: { type: Type.STRING, description: "成长驱动：第二曲线、研发费用" },
    globalBenchmark: { type: Type.STRING, description: "全球对标：海外占比、估值差" },
    financialAudit: { type: Type.STRING, description: "财务扫雷：FCF、商誉、账款周期" },
    marginOfSafety: { type: Type.STRING, description: "安全边际：估值分位、股东回报率" },
    management: { type: Type.STRING, description: "管理层与治理：企业文化、信用、激励" },
    fatalRisks: { type: Type.STRING, description: "致命风险：客户集中度、质押、实控人" },
    industryCycle: { type: Type.STRING, description: "行业周期：复苏/过热/滞胀/衰退" },
    tradingStrategy: { type: Type.STRING, description: "交易策略：仓位、止损、买入点" }
  },
  required: [
    "businessModel", "competitiveMoat", "growthDrivers", "globalBenchmark", 
    "financialAudit", "marginOfSafety", "management", "fatalRisks", 
    "industryCycle", "tradingStrategy"
  ]
};

export async function generateStockAnalysis(symbol: string, name: string): Promise<any> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `针对股票 ${name} (${symbol}) 进行深度投资价值分析。请严格按照 10 个维度进行，要求内容客观严谨，包含具体的财务逻辑。语言为中文。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Analysis generation failed:", error);
    throw error;
  }
}
