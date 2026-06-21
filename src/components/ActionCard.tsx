import { memo } from 'react';
import { Action } from '../types';
import { Leaf, Bike, Zap, ShoppingBag, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface ActionCardProps {
  action: Action;
  onLog: (actionId: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  transport: <Bike className="w-5 h-5 text-eco-400" />,
  food: <Leaf className="w-5 h-5 text-eco-400" />,
  energy: <Zap className="w-5 h-5 text-eco-400" />,
  consumption: <ShoppingBag className="w-5 h-5 text-eco-400" />,
};

export const ActionCard = memo(({ action, onLog }: ActionCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-surface-900 border border-surface-800 rounded-2xl p-5 flex flex-col justify-between transition-shadow hover:shadow-lg hover:shadow-eco-900/20"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 bg-eco-950 rounded-lg">
            {iconMap[action.category] || <Leaf className="w-5 h-5 text-eco-400" />}
          </div>
          <div className="flex items-center space-x-1 bg-surface-950 px-2.5 py-1 rounded-full border border-surface-800">
            <span className="text-xs font-mono text-eco-400 font-medium">+{action.creditsEarned} PCC</span>
          </div>
        </div>
        <h3 className="text-lg font-display font-medium text-surface-50 mb-2 tracking-tight">
          {action.title}
        </h3>
        <p className="text-sm text-surface-300 leading-relaxed">
          {action.description}
        </p>
      </div>
      
      <div className="mt-5 pt-4 border-t border-surface-800 flex items-center justify-between">
        <div className="text-xs text-surface-400">
          Saves <strong className="text-surface-100 font-mono">{action.carbonSavedKg}kg</strong> CO₂
        </div>
        <button
          onClick={() => onLog(action.id)}
          className="flex items-center justify-center bg-eco-600 hover:bg-eco-500 text-white p-2 rounded-xl transition-colors active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-eco-400 focus:ring-offset-2 focus:ring-offset-surface-900"
          aria-label={`Log ${action.title}`}
          title="Log Action"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
});
