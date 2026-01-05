import React, { useState, useEffect } from 'react';
import { CreditScoreResult, GigWorkerInput } from '../types';
import ScoreGauge from './ScoreGauge';
import FinancialAdvisorChat from './FinancialAdvisorChat';
import { createAdvisorChat } from '../services/geminiService';
import { CheckCircle, AlertTriangle, TrendingUp, Info, MessageSquareText } from 'lucide-react';
import { Chat } from '@google/genai';

interface Props {
  result: CreditScoreResult;
  inputData: GigWorkerInput; // Passed down to initialize chat context
  onReset: () => void;
}

const WorkerResults: React.FC<Props> = ({ result, inputData, onReset }) => {
  const [showChat, setShowChat] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);

  useEffect(() => {
    // Initialize chat session when results load
    const session = createAdvisorChat(inputData, result);
    setChatSession(session);
  }, [result, inputData]);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header Card */}
      <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/60 p-8 relative overflow-hidden group hover:shadow-indigo-500/10 transition-shadow duration-500">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        {/* Abstract background blob */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
            <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Your GigTrust Score</h2>
                <p className="text-gray-500 mb-8 text-lg">Generated based on your work patterns, not just bank history.</p>
                
                <div className="inline-block relative group">
                    <div className="absolute inset-0 bg-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                    <div className="relative px-6 py-4 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/80">
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Eligible Loan Amount</span>
                        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-violet-700">
                            ₹{(result.maxLoanAmount || 0).toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-center transform hover:scale-105 transition-transform duration-500">
                <ScoreGauge score={result.score} />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Analysis Card */}
                <div className="bg-white/60 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/50 h-full hover:bg-white/70 transition-colors">
                    <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg mr-3">
                            <Info className="w-5 h-5 text-blue-600" />
                        </div>
                        Score Factors
                    </h3>
                    <div className="space-y-4">
                        {result.analysis && result.analysis.map((item, idx) => (
                            <div key={idx} className="flex items-start p-3 bg-white/40 rounded-xl border border-white/40 hover:border-blue-200 transition-colors">
                                <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 mr-3 ${idx === 0 ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800">{item.title}</p>
                                    <p className="text-xs leading-relaxed text-gray-600 mt-1">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pros & Cons */}
                <div className="bg-white/60 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/50 h-full hover:bg-white/70 transition-colors">
                  <h3 className="text-lg font-bold text-gray-800 mb-5">Profile Highlights</h3>
                  <div className="space-y-5">
                      <div className="space-y-2">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pl-1">Strengths</p>
                          {result.pros && result.pros.map((pro, i) => (
                              <div key={i} className="flex items-center text-sm font-medium text-green-800 bg-green-50/50 border border-green-100/50 px-3 py-2.5 rounded-xl">
                                  <CheckCircle className="w-4 h-4 mr-2 text-green-600" /> {pro}
                              </div>
                          ))}
                      </div>
                      <div className="space-y-2">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pl-1">Areas for Improvement</p>
                          {result.cons && result.cons.map((con, i) => (
                              <div key={i} className="flex items-center text-sm font-medium text-amber-800 bg-amber-50/50 border border-amber-100/50 px-3 py-2.5 rounded-xl">
                                  <AlertTriangle className="w-4 h-4 mr-2 text-amber-600" /> {con}
                              </div>
                          ))}
                      </div>
                  </div>
                </div>
            </div>

             {/* Recommendations */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl shadow-xl shadow-indigo-500/20 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                     <TrendingUp size={140} />
                </div>
                <h3 className="text-xl font-bold mb-6 flex items-center relative z-10">
                    <TrendingUp className="w-6 h-6 mr-3 text-indigo-200" />
                    How to improve your score
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                    {result.recommendations && result.recommendations.map((rec, i) => (
                        <div key={i} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors">
                            <p className="text-sm leading-relaxed font-medium text-indigo-50">{rec}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Chat Section */}
        <div className="lg:col-span-1 h-full">
           {chatSession ? (
             <div className="sticky top-24 h-[600px]">
                <FinancialAdvisorChat chatSession={chatSession} />
             </div>
           ) : (
             <div className="h-full bg-white/20 backdrop-blur-md rounded-3xl animate-pulse"></div>
           )}
        </div>
      </div>

      <div className="flex justify-center pt-8">
          <button 
            onClick={onReset}
            className="text-gray-500 hover:text-indigo-600 font-semibold text-sm transition-colors py-2 px-4 rounded-lg hover:bg-white/50"
          >
              ← Calculate for another profile
          </button>
      </div>
    </div>
  );
};

export default WorkerResults;