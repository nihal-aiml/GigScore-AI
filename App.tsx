import React, { useState } from 'react';
import { UserRole, GigWorkerInput, CreditScoreResult } from './types';
import WorkerInputForm from './components/WorkerInputForm';
import WorkerResults from './components/WorkerResults';
import LenderDashboard from './components/LenderDashboard';
import { generateCreditScore } from './services/geminiService';
import { ShieldCheck, LayoutDashboard, UserCircle } from 'lucide-react';

function App() {
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.WORKER);
  const [workerData, setWorkerData] = useState<GigWorkerInput | null>(null);
  const [scoreResult, setScoreResult] = useState<CreditScoreResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleWorkerSubmit = async (data: GigWorkerInput) => {
    setIsLoading(true);
    setError(null);
    setWorkerData(data);
    try {
      const result = await generateCreditScore(data);
      setScoreResult(result);
    } catch (err) {
      console.error(err);
      setError("Failed to generate credit score. Please check your API key or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetWorker = () => {
    setScoreResult(null);
    setWorkerData(null);
  };

  return (
    <div className="min-h-screen text-gray-800">
      {/* Glassy Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="bg-indigo-600/10 p-2 rounded-lg backdrop-blur-sm">
                 <ShieldCheck className="h-6 w-6 text-indigo-600" />
              </div>
              <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                GigScore AI
              </span>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => setActiveRole(UserRole.WORKER)}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeRole === UserRole.WORKER 
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' 
                  : 'text-gray-600 hover:bg-black/5'
                }`}
              >
                <UserCircle className="w-4 h-4 mr-2" />
                Worker
              </button>
              <button 
                onClick={() => setActiveRole(UserRole.LENDER)}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeRole === UserRole.LENDER 
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' 
                  : 'text-gray-600 hover:bg-black/5'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Lender
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {activeRole === UserRole.WORKER && (
          <div className="max-w-6xl mx-auto">
            {!scoreResult ? (
              <div className="animate-fade-in max-w-4xl mx-auto">
                <div className="mb-10 text-center">
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
                    Unlocking Financial Power for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Gig Workers</span>
                  </h1>
                  <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    Your hard work deserves credit. We use behavior and performance to build your dynamic credit score.
                  </p>
                </div>
                {error && (
                  <div className="mb-6 p-4 bg-red-50/80 backdrop-blur-md text-red-700 rounded-2xl border border-red-200 flex items-center shadow-sm">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </div>
                )}
                <WorkerInputForm onSubmit={handleWorkerSubmit} isLoading={isLoading} />
              </div>
            ) : (
              // We know workerData is not null here because scoreResult exists
              <WorkerResults result={scoreResult} inputData={workerData!} onReset={resetWorker} />
            )}
          </div>
        )}

        {activeRole === UserRole.LENDER && (
          <LenderDashboard />
        )}
      </main>

      <footer className="mt-12 py-8 text-center">
         <div className="max-w-7xl mx-auto px-4 text-gray-400 text-sm">
            <p>&copy; 2024 GigScore AI. <span className="text-indigo-400">Empowering the Gig Economy.</span></p>
         </div>
      </footer>
    </div>
  );
}

export default App;