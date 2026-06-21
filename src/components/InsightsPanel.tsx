import { memo } from 'react';
import { Lightbulb, Trophy, AlertCircle, Leaf } from 'lucide-react';
import { motion } from 'motion/react';

interface InsightsProps {
  totalCarbonSaved: number;
  totalCredits: number;
  categoryStats: Record<string, number>;
}

export const InsightsPanel = memo(({ totalCarbonSaved, totalCredits, categoryStats }: InsightsProps) => {
  // Simple insight generation based on data
  const primaryCategory = Object.keys(categoryStats).reduce((a, b) => categoryStats[a] > categoryStats[b] ? a : b, 'transport');
  
  let primaryMessage = "Start logging actions to see your impact analysis.";
  if (totalCarbonSaved > 0) {
    primaryMessage = `Your biggest impact is in ${primaryCategory}. You've saved ${categoryStats[primaryCategory]?.toFixed(1) || 0}kg CO₂ here!`;
  }

  return (
    <div className="space-y-4">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-eco-950/50 border border-eco-900/50 p-5 rounded-2xl"
      >
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-eco-900/50 text-eco-400 rounded-full mt-0.5">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-surface-50 font-medium mb-1">AI Impact Analysis</h4>
            <p className="text-sm text-surface-300 leading-relaxed">
              {primaryMessage} We suggest looking into Energy-saving actions to balance your footprint reduction portfolio.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-surface-900 border border-surface-800 p-4 rounded-xl flex items-center space-x-4">
           <div className="p-2.5 bg-surface-800 rounded-full text-surface-300">
             <Trophy className="w-5 h-5 text-yellow-500" />
           </div>
           <div>
             <p className="text-xs text-surface-400 uppercase tracking-wider font-semibold">Milestone</p>
             <p className="text-surface-50 font-medium text-sm mt-0.5">
               {totalCredits >= 100 ? 'Carbon Centurion Reached!' : `${100 - totalCredits} PCC to next Rank`}
             </p>
           </div>
        </div>
        
        <div className="bg-surface-900 border border-surface-800 p-4 rounded-xl flex items-center space-x-4">
           <div className="p-2.5 bg-surface-800 rounded-full text-surface-300">
             <Leaf className="w-5 h-5 text-eco-500" />
           </div>
           <div>
             <p className="text-xs text-surface-400 uppercase tracking-wider font-semibold">Equivalence</p>
             <p className="text-surface-50 font-medium text-sm mt-0.5">
               Like planting <strong className="text-eco-400 font-mono">{(totalCarbonSaved / 21).toFixed(1)}</strong> trees
             </p>
           </div>
        </div>
      </div>
    </div>
  );
});
