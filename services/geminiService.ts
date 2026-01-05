import { GoogleGenAI, Type } from "@google/genai";
import { GigWorkerInput, CreditScoreResult, MarketReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_ID = "gemini-2.5-flash";

export const generateCreditScore = async (data: GigWorkerInput): Promise<CreditScoreResult> => {
  const systemInstruction = `
    You are an advanced AI Credit Scoring Engine specifically designed for the Gig Economy.
    Traditional credit bureaus fail to assess gig workers because they lack fixed salaries.
    Your job is to analyze behavioral and alternative financial data to generate a "GigTrust Score" (0-100).

    Analyze the provided data points:
    - Earnings Volatility: Lower is better.
    - On-Time Completion: Higher is better (reliability).
    - Ratings: Higher is better (customer satisfaction).
    - Late Night Work: Can indicate hard work but also higher risk/desperation depending on context.
    - Savings Rate: Higher is better (financial discipline).

    Output a strictly structured JSON response containing the score, risk level, loan eligibility, and detailed analysis.
  `;

  const prompt = `
    Analyze the following gig worker profile:
    Platform: ${data.platform}
    Monthly Earnings: ₹${data.monthlyEarnings}
    Earnings Volatility: ${data.earningsVolatility}
    On-Time Completion Rate: ${data.onTimeCompletionRate}%
    Average Rating: ${data.averageRating}/5
    Jobs (Last 30 days): ${data.jobsCompletedLast30Days}
    Savings Rate: ${data.savingsRate}%
    Late Night Work Ratio: ${data.lateNightWorkRatio}%
  `;

  const response = await ai.models.generateContent({
    model: MODEL_ID,
    contents: prompt,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Credit score between 300 and 900" },
          riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
          maxLoanAmount: { type: Type.NUMBER, description: "Recommended max loan in INR" },
          analysis: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as CreditScoreResult;
  }
  
  throw new Error("Failed to generate credit score");
};

export const createAdvisorChat = (userData: GigWorkerInput, scoreResult: CreditScoreResult) => {
  return ai.chats.create({
    model: MODEL_ID,
    config: {
      systemInstruction: `
        You are 'GigScore Advisor', a friendly and knowledgeable financial assistant for a gig worker.
        
        The user has just received their credit score analysis:
        - Score: ${scoreResult.score}/900
        - Risk Level: ${scoreResult.riskLevel}
        - Platform: ${userData.platform}
        - Earnings: ₹${userData.monthlyEarnings}
        - Pros: ${scoreResult.pros.join(", ")}
        - Cons: ${scoreResult.cons.join(", ")}

        Your goal is to explain their score, answer questions about how to improve it, and provide financial tips.
        Keep answers concise, encouraging, and easy to understand. Do not use complex financial jargon.
        If they ask for a loan, refer them to the 'Lender View' or say they are eligible for up to ₹${scoreResult.maxLoanAmount}.
      `
    }
  });
};

export const generateMarketReport = async (stats: any): Promise<MarketReport> => {
  const prompt = `
    Generate a concise Executive Market Risk Report for a Gig Worker Lending Platform based on these real-time stats:
    ${JSON.stringify(stats)}

    The report should highlight:
    1. A summary of the current portfolio health.
    2. Emerging risk trends (e.g., specific platforms or income brackets).
    3. A business opportunity for lenders.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_ID,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          riskTrend: { type: Type.STRING },
          opportunity: { type: Type.STRING }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as MarketReport;
  }
  throw new Error("Failed to generate market report");
};
