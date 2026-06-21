import { useState } from 'react';
import { useCarbonStore } from './useCarbonStore';
import { AVAILABLE_ACTIONS } from './types';
import { ActionCard } from './components/ActionCard';
import { DashboardChart } from './components/DashboardChart';
import { InsightsPanel } from './components/InsightsPanel';
import { LogHistory } from './components/LogHistory';
import { Globe2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'overview' | 'actions' | 'history';

export default function App() {
  const { logs, addLog, removeLog, totalCarbonSaved, totalCredits, categoryStats, chartData, isLoaded } = useCarbonStore();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!isLoaded) return <div className="min-h-screen bg-surface-950 flex items-center justify-center text-eco-500">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-surface-950 text-surface-50 font-sans selection:bg-eco-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface-950/80 backdrop-blur-xl border-b border-surface-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-eco-500 p-1.5 rounded-lg text-surface-950 shadow-[0_0_15px_rgba(34,197,94,0.4)]">
              <Globe2 className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight text-white flex items-center space-x-2">
              <span>PCC</span>
              <span className="text-surface-500 font-normal text-sm hidden sm:inline-block">Planetary Care Credits</span>
            </h1>
          </div>
          
          <nav className="flex space-x-1 bg-surface-900 border border-surface-800 p-1 rounded-xl">
            {(['overview', 'actions', 'history'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${
                  activeTab === tab 
                    ? 'bg-surface-800 text-surface-50 shadow-sm' 
                    : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Hero Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-gradient-to-br from-surface-900 to-surface-950 border border-surface-800 p-6 rounded-3xl relative overflow-hidden">
                   <div className="absolute -right-10 -top-10 w-40 h-40 bg-eco-500/10 rounded-full blur-3xl"></div>
                   <h2 className="text-surface-400 text-sm font-medium uppercase tracking-wider mb-2">Total Carbon Saved</h2>
                   <div className="flex items-baseline space-x-2">
                     <span className="text-5xl font-display font-bold tracking-tight text-surface-50">{totalCarbonSaved.toFixed(1)}</span>
                     <span className="text-xl text-surface-500 font-mono">kg CO₂</span>
                   </div>
                 </div>

                 <div className="bg-gradient-to-br from-eco-950 to-surface-950 border border-eco-900/50 p-6 rounded-3xl relative overflow-hidden">
                   <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-eco-500/10 rounded-full blur-3xl"></div>
                   <h2 className="text-eco-400/80 text-sm font-medium uppercase tracking-wider mb-2">PCC Balance</h2>
                   <div className="flex items-baseline space-x-2">
                     <span className="text-5xl font-display font-bold tracking-tight text-white drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]">{totalCredits}</span>
                     <span className="text-xl text-eco-500/80 font-mono">Credits</span>
                   </div>
                 </div>
              </div>

              {/* Chart & Insights Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-surface-900 border border-surface-800 rounded-3xl p-6">
                  <h3 className="text-lg font-display font-medium mb-6">Impact Over Time</h3>
                  <DashboardChart data={chartData} />
                </div>
                
                <div className="bg-surface-950 border border-surface-800 rounded-3xl p-6 shadow-inner">
                  <h3 className="text-lg font-display font-medium mb-6">Your Insights</h3>
                  <InsightsPanel totalCarbonSaved={totalCarbonSaved} totalCredits={totalCredits} categoryStats={categoryStats} />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'actions' && (
            <motion.div 
              key="actions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-display font-bold text-surface-50">Log an Action</h2>
                  <p className="text-surface-400 mt-1">Select completed actions to earn Planetary Care Credits.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {AVAILABLE_ACTIONS.map(action => (
                  <ActionCard key={action.id} action={action} onLog={addLog} />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-3xl mx-auto space-y-6"
            >
               <div>
                  <h2 className="text-2xl font-display font-bold text-surface-50">Log History</h2>
                  <p className="text-surface-400 mt-1">Review your recent Earth-saving activities.</p>
               </div>
               
               <LogHistory logs={logs} onRemove={removeLog} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

