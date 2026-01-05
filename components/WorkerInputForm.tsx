import React, { useState, useEffect } from 'react';
import { GigWorkerInput } from '../types';
import { Briefcase, DollarSign, Activity, Clock, Star, TrendingUp, ChevronRight, ChevronLeft, Info, ArrowRight, Zap, Trophy, Sparkles, Medal } from 'lucide-react';

interface Props {
  onSubmit: (data: GigWorkerInput) => void;
  isLoading: boolean;
}

const WorkerInputForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<GigWorkerInput>({
    platform: 'Swiggy',
    monthlyEarnings: 25000,
    earningsVolatility: 'Medium',
    onTimeCompletionRate: 92,
    averageRating: 4.5,
    jobsCompletedLast30Days: 140,
    savingsRate: 10,
    lateNightWorkRatio: 20,
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const [points, setPoints] = useState(0);

  useEffect(() => {
    // Animate points when step changes
    const targetPoints = currentStep * 20;
    const interval = setInterval(() => {
        setPoints(prev => {
            if (prev < targetPoints) return prev + 1;
            if (prev > targetPoints) return prev - 1;
            clearInterval(interval);
            return prev;
        });
    }, 20);
    return () => clearInterval(interval);
  }, [currentStep]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'platform' || name === 'earningsVolatility' ? value : Number(value)
    }));
  };

  const nextStep = () => {
    setShowReward(true);
    setTimeout(() => setShowReward(false), 800);
    setCurrentStep(prev => Math.min(prev + 1, 5));
  };
  
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const steps = [
    { title: "Welcome", description: "Start your journey" },
    { title: "Income", description: "Earnings & Platform" },
    { title: "Stability", description: "Consistency metrics" },
    { title: "Quality", description: "Performance ratings" },
    { title: "Habits", description: "Savings & Effort" },
    { title: "Review", description: "Confirm details" },
  ];

  // Glassy Input classes
  const inputClasses = "block w-full rounded-xl border border-white/60 bg-white/40 focus:bg-white/80 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-300 ease-in-out shadow-sm p-3 backdrop-blur-sm text-gray-800 placeholder-gray-400";
  const iconClasses = "h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors duration-300";

  const renderIntro = () => (
    <div className="text-center py-10 px-6">
      <div className="relative inline-block mx-auto mb-8 group cursor-pointer">
        <div className="absolute inset-0 bg-yellow-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
        <div className="bg-gradient-to-br from-indigo-500 to-violet-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl shadow-indigo-500/20 rotate-3 transition-transform group-hover:rotate-6 relative z-10">
            <Trophy className="w-12 h-12 text-yellow-300 drop-shadow-md" />
        </div>
        <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md border-2 border-white animate-bounce">
            +100 XP
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Earn Your Trust Badge</h2>
      <p className="text-gray-600 mb-10 max-w-md mx-auto text-lg leading-relaxed">
        Complete your profile to unlock your <span className="font-semibold text-indigo-600">Dynamic Credit Score</span>. 
        Each step builds your financial reputation.
      </p>
      <button 
        onClick={nextStep}
        className="inline-flex items-center px-10 py-4 border border-transparent text-lg font-bold rounded-2xl shadow-xl shadow-indigo-500/30 text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden group"
      >
        <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></span>
        Start Assessment <ArrowRight className="ml-2 w-5 h-5" />
      </button>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="bg-blue-50/50 backdrop-blur-sm border border-blue-100 p-4 mb-6 rounded-2xl flex items-start shadow-sm">
            <div className="flex-shrink-0 mt-0.5">
                <Info className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
                <p className="text-sm text-blue-700 font-medium">
                    Lenders look at <span className="font-bold">Earning Capacity</span> to ensure you can repay loans comfortably.
                </p>
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Primary Platform</label>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Briefcase className={iconClasses} />
                </div>
                <input
                type="text"
                name="platform"
                value={formData.platform}
                onChange={handleChange}
                className={`pl-10 ${inputClasses}`}
                placeholder="e.g. Swiggy, Uber"
                />
            </div>
            <p className="mt-2 text-xs text-gray-500 ml-1">The app you use most for work.</p>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Earnings (₹)</label>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className={iconClasses} />
                </div>
                <input
                type="number"
                name="monthlyEarnings"
                value={formData.monthlyEarnings}
                onChange={handleChange}
                className={`pl-10 ${inputClasses}`}
                />
            </div>
            <p className="mt-2 text-xs text-gray-500 ml-1">Your average take-home pay per month.</p>
        </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-fade-in">
         <div className="bg-blue-50/50 backdrop-blur-sm border border-blue-100 p-4 mb-6 rounded-2xl flex items-start shadow-sm">
            <div className="flex-shrink-0 mt-0.5">
                <Info className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
                <p className="text-sm text-blue-700 font-medium">
                    <span className="font-bold">Stability</span> is key. Consistent work history is better than high but unpredictable income.
                </p>
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Earnings Volatility</label>
            <div className="relative group">
              <select
                  name="earningsVolatility"
                  value={formData.earningsVolatility}
                  onChange={handleChange}
                  className={inputClasses}
              >
                  <option value="Low">Low (Stable income every week)</option>
                  <option value="Medium">Medium (Fluctuates seasonally)</option>
                  <option value="High">High (Very unpredictable)</option>
              </select>
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Jobs Completed (Last 30 Days)</label>
             <div className="relative group">
               <input
                  type="number"
                  name="jobsCompletedLast30Days"
                  value={formData.jobsCompletedLast30Days}
                  onChange={handleChange}
                  className={inputClasses}
                />
             </div>
             <p className="mt-2 text-xs text-gray-500 ml-1">More jobs indicate higher engagement and reliability.</p>
        </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="bg-blue-50/50 backdrop-blur-sm border border-blue-100 p-4 mb-6 rounded-2xl flex items-start shadow-sm">
            <div className="flex-shrink-0 mt-0.5">
                <Info className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
                <p className="text-sm text-blue-700 font-medium">
                    Your <span className="font-bold">Reputation</span> acts as social collateral. High ratings compensate for lack of credit history.
                </p>
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Average Rating (0-5)</label>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Star className={`${iconClasses} text-yellow-400 group-focus-within:text-yellow-500`} />
                </div>
                <input
                type="number"
                step="0.1"
                max="5"
                name="averageRating"
                value={formData.averageRating}
                onChange={handleChange}
                className={`pl-10 ${inputClasses}`}
                />
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">On-Time Completion Rate (%)</label>
            <div className="relative group">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Clock className={iconClasses} />
              </div>
              <input
                type="number"
                max="100"
                name="onTimeCompletionRate"
                value={formData.onTimeCompletionRate}
                onChange={handleChange}
                className={`pl-10 ${inputClasses}`}
              />
            </div>
        </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6 animate-fade-in">
         <div className="bg-blue-50/50 backdrop-blur-sm border border-blue-100 p-4 mb-6 rounded-2xl flex items-start shadow-sm">
            <div className="flex-shrink-0 mt-0.5">
                <Info className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
                <p className="text-sm text-blue-700 font-medium">
                    <span className="font-bold">Financial Habits</span> like saving and working hard hours (late night) show discipline and grit.
                </p>
            </div>
        </div>

        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Savings Rate (% of income)</label>
            <div className="relative group">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <TrendingUp className={iconClasses} />
              </div>
              <input
                type="number"
                max="100"
                name="savingsRate"
                value={formData.savingsRate}
                onChange={handleChange}
                className={`pl-10 ${inputClasses}`}
              />
            </div>
            <p className="mt-2 text-xs text-gray-500 ml-1">Even small savings count towards better credit.</p>
        </div>

         <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Late Night Work Ratio (%)</label>
            <div className="relative group">
              <input
                type="number"
                max="100"
                name="lateNightWorkRatio"
                value={formData.lateNightWorkRatio}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
            <p className="mt-2 text-xs text-gray-500 ml-1">Percentage of jobs done after 10 PM.</p>
        </div>
    </div>
  );

  const renderReview = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center p-3 bg-yellow-100 rounded-full mb-2 animate-bounce">
                <Medal className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Level Completed!</h3>
            <p className="text-sm text-gray-500">You've earned <span className="font-bold text-indigo-600">100 Trust XP</span></p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Platform</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.platform}</span>
            </div>
            <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Monthly Earnings</span>
                <span className="font-semibold text-gray-900 text-lg">₹{formData.monthlyEarnings}</span>
            </div>
             <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Volatility</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.earningsVolatility}</span>
            </div>
             <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Recent Jobs</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.jobsCompletedLast30Days}</span>
            </div>
             <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Avg Rating</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.averageRating} <Star className="w-4 h-4 inline text-yellow-500 mb-1" /></span>
            </div>
             <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">On-Time Rate</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.onTimeCompletionRate}%</span>
            </div>
             <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Savings Rate</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.savingsRate}%</span>
            </div>
             <div className="bg-white/50 border border-white/60 p-4 rounded-xl shadow-sm">
                <span className="block text-gray-500 mb-1">Late Night Ratio</span>
                <span className="font-semibold text-gray-900 text-lg">{formData.lateNightWorkRatio}%</span>
            </div>
        </div>

        <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex justify-center py-4 px-6 border border-transparent rounded-2xl shadow-xl text-lg font-bold text-white transition-all duration-300 ${
            isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 hover:scale-[1.02] hover:shadow-indigo-500/25'
            }`}
        >
            {isLoading ? (
            <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Profile...
            </span>
            ) : (
            'Generate Credit Score'
            )}
        </button>
    </div>
  );

  return (
    <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden min-h-[500px] flex flex-col transition-all duration-500 relative">
      
      {/* Gamification Floating Feedback */}
      {showReward && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none animate-bounce">
              <div className="bg-yellow-400 text-yellow-900 font-bold px-6 py-2 rounded-full shadow-lg border-2 border-white flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" /> +20 XP
              </div>
          </div>
      )}

      {/* Header / Progress */}
      {currentStep > 0 && (
          <div className="bg-white/40 border-b border-gray-100 p-6">
              <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mr-3">
                        Step {currentStep} of 5
                    </span>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                        {steps[currentStep].title}
                    </span>
                  </div>
                  
                  {/* Trust XP Counter */}
                  <div className="flex items-center bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      <Zap className="w-3 h-3 mr-1 text-yellow-400 fill-yellow-400" />
                      {points} XP
                  </div>
              </div>
              
              {/* Enhanced Progress Bar */}
              <div className="relative w-full bg-gray-200/60 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-700 ease-out shadow-lg"
                    style={{ width: `${(currentStep / 5) * 100}%` }}
                  >
                      <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/50 animate-pulse"></div>
                  </div>
              </div>
          </div>
      )}

      {/* Content */}
      <div className="flex-1 p-6 md:p-10 flex flex-col justify-center">
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto w-full">
            {currentStep === 0 && renderIntro()}
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
            {currentStep === 5 && renderReview()}
        </form>
      </div>

      {/* Navigation Footer */}
      {currentStep > 0 && currentStep < 5 && (
          <div className="p-6 border-t border-gray-100/50 bg-white/30 flex justify-between">
              <button 
                type="button"
                onClick={prevStep}
                className="flex items-center px-6 py-2.5 border border-white/60 shadow-sm text-sm font-semibold rounded-xl text-gray-700 bg-white/60 hover:bg-white hover:text-gray-900 transition-all"
              >
                  <ChevronLeft className="w-4 h-4 mr-2" /> Back
              </button>
              <button 
                type="button"
                onClick={nextStep}
                className="flex items-center px-6 py-2.5 border border-transparent shadow-lg shadow-indigo-500/20 text-sm font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/40 transition-all transform hover:-translate-y-0.5 group"
              >
                  Next <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
          </div>
      )}
       {currentStep === 5 && (
          <div className="p-6 border-t border-gray-100/50 bg-white/30 flex justify-start">
               <button 
                type="button"
                onClick={prevStep}
                className="flex items-center px-6 py-2.5 border border-white/60 shadow-sm text-sm font-semibold rounded-xl text-gray-700 bg-white/60 hover:bg-white hover:text-gray-900 transition-all"
              >
                  <ChevronLeft className="w-4 h-4 mr-2" /> Edit Profile
              </button>
          </div>
      )}
    </div>
  );
};

export default WorkerInputForm;