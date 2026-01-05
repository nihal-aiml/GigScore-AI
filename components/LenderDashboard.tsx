import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Search, Filter, ArrowRight, User, Sparkles, FileText, TrendingUp, AlertOctagon, X, CheckCircle, Clock, Star, Activity, Wallet } from 'lucide-react';
import { generateMarketReport } from '../services/geminiService';
import { MarketReport } from '../types';
import ScoreGauge from './ScoreGauge';

const initialApplicants = [
  { id: 1, name: "Ramesh K.", platform: "Swiggy", score: 780, risk: "Low", income: 28000, status: 'Pending' },
  { id: 2, name: "Suresh P.", platform: "Uber", score: 620, risk: "Medium", income: 35000, status: 'Pending' },
  { id: 3, name: "Anita D.", platform: "UrbanClap", score: 810, risk: "Low", income: 42000, status: 'Pending' },
  { id: 4, name: "Vikram S.", platform: "Zomato", score: 450, risk: "High", income: 18000, status: 'Pending' },
  { id: 5, name: "John D.", platform: "Dunzo", score: 590, risk: "Medium", income: 22000, status: 'Pending' },
];

const riskData = [
  { name: 'Low Risk', value: 45, color: '#22c55e' },
  { name: 'Medium Risk', value: 35, color: '#eab308' },
  { name: 'High Risk', value: 20, color: '#ef4444' },
];

const platformData = [
  { name: 'Swiggy', workers: 120 },
  { name: 'Zomato', workers: 98 },
  { name: 'Uber', workers: 86 },
  { name: 'Blinkit', workers: 54 },
];

const LenderDashboard: React.FC = () => {
  const [marketReport, setMarketReport] = useState<MarketReport | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [applicants, setApplicants] = useState(initialApplicants);
  const [selectedApplicant, setSelectedApplicant] = useState<typeof initialApplicants[0] | null>(null);

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    try {
      // Mock aggregate stats passed to AI
      const stats = {
        totalWorkers: 358,
        avgScore: 650,
        riskDistribution: { low: "45%", medium: "35%", high: "20%" },
        dominantPlatforms: ["Swiggy", "Zomato"]
      };
      const report = await generateMarketReport(stats);
      setMarketReport(report);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApprove = () => {
    if (!selectedApplicant) return;
    
    setApplicants(prev => prev.map(app => 
        app.id === selectedApplicant.id ? { ...app, status: 'Approved' } : app
    ));
    setSelectedApplicant(null);
  };

  // Helper to simulate detailed data based on the simple mock score
  const getMockDetails = (applicant: typeof initialApplicants[0]) => {
    const isHigh = applicant.score >= 700;
    const isMed = applicant.score >= 550 && applicant.score < 700;
    
    return {
        volatility: isHigh ? 'Low' : isMed ? 'Medium' : 'High',
        rating: isHigh ? 4.8 : isMed ? 4.2 : 3.5,
        onTime: isHigh ? 98 : isMed ? 92 : 85,
        savings: isHigh ? '15%' : isMed ? '8%' : '2%',
        history: isHigh ? '12mo+' : isMed ? '6mo' : '2mo',
        pros: isHigh ? ['Consistent earnings (>6mo)', 'High customer rating (4.8)', 'Low cancellation rate'] : ['Working in high demand zone', 'Increasing activity trend'],
        cons: isHigh ? [] : isMed ? ['Occasional income dips', 'Medium savings rate'] : ['High volatility', 'Frequent late night shifts', 'Low savings'],
        maxLoan: isHigh ? 50000 : isMed ? 25000 : 5000
    };
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-3xl font-bold text-gray-900">Lender Overview</h2>
           <p className="text-gray-500 mt-1">Real-time risk assessment of gig workforce pool.</p>
        </div>
        <div className="flex gap-3">
            <button className="flex items-center space-x-2 px-5 py-2.5 bg-white/60 backdrop-blur-md border border-white/60 rounded-xl shadow-sm hover:bg-white hover:shadow-md transition-all text-sm font-medium text-gray-700">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
            </button>
             <button className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:shadow-indigo-500/40 transition-all text-sm font-medium">
                <span>Export Data</span>
            </button>
        </div>
      </div>

      {/* AI Market Intelligence Section */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform duration-1000 group-hover:scale-110">
          <Sparkles size={140} />
        </div>
        <div className="relative z-10">
           <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
             <div>
                <h3 className="text-2xl font-bold flex items-center">
                   <Sparkles className="w-6 h-6 mr-3 text-yellow-400" />
                   AI Market Intelligence
                </h3>
                <p className="text-indigo-200 text-sm mt-2 max-w-lg">
                    Generate real-time executive summaries using Gemini 2.5 Flash to identify opportunities and risks in the gig economy.
                </p>
             </div>
             <button 
               onClick={handleGenerateReport}
               disabled={isGenerating}
               className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-sm font-semibold transition-all flex items-center shadow-lg backdrop-blur-md"
             >
               {isGenerating ? (
                 <span className="flex items-center"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div> Analyzing...</span>
               ) : (
                 <>Generate Report <FileText className="w-4 h-4 ml-2" /></>
               )}
             </button>
           </div>

           {marketReport && (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                   <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-3 flex items-center">
                     <TrendingUp className="w-3 h-3 mr-2" /> Market Summary
                   </h4>
                   <p className="text-sm leading-relaxed text-gray-200">{marketReport.summary}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                   <h4 className="text-xs font-bold text-red-300 uppercase tracking-widest mb-3 flex items-center">
                     <AlertOctagon className="w-3 h-3 mr-2" /> Risk Trends
                   </h4>
                   <p className="text-sm leading-relaxed text-gray-200">{marketReport.riskTrend}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                   <h4 className="text-xs font-bold text-green-300 uppercase tracking-widest mb-3 flex items-center">
                     <Sparkles className="w-3 h-3 mr-2" /> Opportunity
                   </h4>
                   <p className="text-sm leading-relaxed text-gray-200">{marketReport.opportunity}</p>
                </div>
             </div>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Risk Distribution Chart */}
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/60">
          <h3 className="font-bold text-gray-800 mb-8 text-lg">Portfolio Risk Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }} 
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle"/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Breakdown */}
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/60">
           <h3 className="font-bold text-gray-800 mb-8 text-lg">Applicants by Platform</h3>
           <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                     cursor={{ fill: 'rgba(99, 102, 241, 0.1)', radius: 4 }}
                     contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                />
                <Bar dataKey="workers" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Recent Applicants Table */}
      <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/60 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
             <h3 className="font-bold text-gray-800 text-lg">Recent Applications</h3>
             <div className="relative w-full md:w-auto">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search applicant..." className="w-full md:w-64 pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 bg-white/50 backdrop-blur-sm" />
             </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Applicant</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Monthly Income</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">GigScore</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white/40 divide-y divide-gray-50">
              {applicants.map((applicant) => (
                <tr key={applicant.id} className="hover:bg-white/80 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm">
                          <User size={18} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">{applicant.name}</div>
                        <div className="text-xs text-gray-500">ID: #{1000 + applicant.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                      {applicant.platform}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                    ₹{applicant.income?.toLocaleString() ?? '0'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                     <span className={`text-lg font-bold ${
                         applicant.score >= 750 ? 'text-green-600' :
                         applicant.score >= 600 ? 'text-yellow-600' : 'text-red-600'
                     }`}>
                         {applicant.score}
                     </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${
                        applicant.risk === 'Low' ? 'bg-green-50 text-green-700 border-green-100' :
                        applicant.risk === 'Medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                        'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {applicant.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {applicant.status === 'Approved' ? (
                       <span className="text-green-600 flex items-center justify-end font-bold px-4 py-2 bg-green-50 rounded-lg border border-green-100 w-full">
                          Approved <CheckCircle className="w-4 h-4 ml-2" />
                       </span>
                    ) : (
                      <button 
                        onClick={() => setSelectedApplicant(applicant)}
                        className="text-indigo-600 hover:text-indigo-800 flex items-center justify-end w-full group transition-colors px-4 py-2"
                      >
                          Details <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Applicant Details Modal */}
      {selectedApplicant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 px-4 sm:px-6 animate-fade-in">
           <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setSelectedApplicant(null)}></div>
           <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 flex flex-col border border-white/50">
              
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-200/50 flex justify-between items-start sticky top-0 bg-white/80 backdrop-blur-xl z-20">
                 <div className="flex items-center">
                    <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm mr-4">
                       <User size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">{selectedApplicant.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mt-0.5">
                            <span className="bg-gray-100 px-2 py-0.5 rounded text-xs font-semibold">{selectedApplicant.platform}</span>
                            <span>•</span>
                            <span>ID: #{1000 + selectedApplicant.id}</span>
                        </div>
                    </div>
                 </div>
                 <button 
                    onClick={() => setSelectedApplicant(null)} 
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-700"
                 >
                     <X className="w-6 h-6" />
                 </button>
              </div>
              
              {/* Modal Body */}
              <div className="p-8 space-y-8">
                  {(() => {
                      const details = getMockDetails(selectedApplicant);
                      return (
                          <>
                            {/* Score & Main Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="md:col-span-1 flex flex-col items-center justify-center bg-gray-50/50 rounded-2xl p-4 border border-gray-100">
                                    <ScoreGauge score={selectedApplicant.score} />
                                    <div className="mt-4 text-center">
                                        <p className="text-sm font-medium text-gray-500">Risk Assessment</p>
                                        <p className={`text-lg font-bold ${
                                            selectedApplicant.risk === 'Low' ? 'text-green-600' :
                                            selectedApplicant.risk === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                                        }`}>{selectedApplicant.risk} Risk</p>
                                    </div>
                                </div>
                                <div className="md:col-span-2 grid grid-cols-2 gap-4">
                                    <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50 shadow-sm">
                                        <div className="flex items-center text-gray-500 mb-2 text-sm font-medium"><Wallet className="w-4 h-4 mr-2" /> Monthly Income</div>
                                        <div className="text-2xl font-bold text-gray-900">₹{selectedApplicant.income?.toLocaleString() ?? '0'}</div>
                                        <div className="text-xs text-green-600 mt-1 flex items-center"><TrendingUp className="w-3 h-3 mr-1" /> Stable trend</div>
                                    </div>
                                    <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50 shadow-sm">
                                        <div className="flex items-center text-gray-500 mb-2 text-sm font-medium"><Activity className="w-4 h-4 mr-2" /> Volatility</div>
                                        <div className="text-2xl font-bold text-gray-900">{details.volatility}</div>
                                        <div className="text-xs text-gray-500 mt-1">Rolling 30-day avg</div>
                                    </div>
                                    <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50 shadow-sm">
                                        <div className="flex items-center text-gray-500 mb-2 text-sm font-medium"><Star className="w-4 h-4 mr-2" /> Rating</div>
                                        <div className="text-2xl font-bold text-gray-900">{details.rating}/5.0</div>
                                        <div className="text-xs text-gray-500 mt-1">Top 10% in area</div>
                                    </div>
                                    <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50 shadow-sm">
                                        <div className="flex items-center text-gray-500 mb-2 text-sm font-medium"><Clock className="w-4 h-4 mr-2" /> On-Time Rate</div>
                                        <div className="text-2xl font-bold text-gray-900">{details.onTime}%</div>
                                        <div className="text-xs text-gray-500 mt-1">Very reliable</div>
                                    </div>
                                </div>
                            </div>

                            {/* Analysis Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-green-50/50 border border-green-100 rounded-2xl p-6">
                                    <h4 className="font-bold text-green-800 mb-4 flex items-center"><CheckCircle className="w-5 h-5 mr-2" /> Positive Indicators</h4>
                                    <ul className="space-y-3">
                                        {details.pros.map((pro, i) => (
                                            <li key={i} className="flex items-start text-sm text-green-700">
                                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                                                {pro}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-6">
                                    <h4 className="font-bold text-amber-800 mb-4 flex items-center"><AlertOctagon className="w-5 h-5 mr-2" /> Risk Factors</h4>
                                    {details.cons.length > 0 ? (
                                        <ul className="space-y-3">
                                            {details.cons.map((con, i) => (
                                                <li key={i} className="flex items-start text-sm text-amber-700">
                                                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                                                    {con}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-amber-700 italic">No significant risk factors detected.</p>
                                    )}
                                </div>
                            </div>
                            
                            {/* Loan Eligibility */}
                            <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                                <div>
                                    <h4 className="font-bold text-indigo-900">Recommended Loan Eligibility</h4>
                                    <p className="text-sm text-indigo-700">Based on algorithmic risk assessment</p>
                                </div>
                                <div className="text-3xl font-bold text-indigo-600">
                                    ₹{details.maxLoan?.toLocaleString() ?? '0'}
                                </div>
                            </div>
                          </>
                      );
                  })()}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-200/50 bg-gray-50/50 backdrop-blur-md flex justify-end gap-4 rounded-b-3xl">
                  <button 
                     onClick={() => setSelectedApplicant(null)}
                     className="px-6 py-2.5 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                      Close
                  </button>
                  {selectedApplicant.status !== 'Approved' && (
                    <button 
                        onClick={handleApprove}
                        className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5"
                    >
                        Approve Application
                    </button>
                  )}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default LenderDashboard;