import { memo } from 'react';
import { UserLog, AVAILABLE_ACTIONS } from '../types';
import { format, parseISO } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LogHistoryProps {
  logs: UserLog[];
  onRemove: (id: string) => void;
}

export const LogHistory = memo(({ logs, onRemove }: LogHistoryProps) => {
  if (logs.length === 0) {
    return (
      <div className="text-center py-10 bg-surface-900 border border-surface-800 rounded-2xl">
        <p className="text-surface-400 text-sm">No actions logged yet. Start caring for the planet!</p>
      </div>
    );
  }

  return (
    <div className="bg-surface-900 border border-surface-800 rounded-2xl overflow-hidden">
      <ul className="divide-y divide-surface-800">
        <AnimatePresence>
          {logs.slice(0, 10).map((log) => {
            const action = AVAILABLE_ACTIONS.find(a => a.id === log.actionId);
            if (!action) return null;
            
            return (
              <motion.li 
                key={log.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 flex items-center justify-between hover:bg-surface-800/50 transition-colors group"
              >
                <div>
                  <p className="font-medium text-surface-50 text-sm">{action.title}</p>
                  <p className="text-xs text-surface-400 mt-1">
                    {format(parseISO(log.timestamp), 'MMM d, h:mm a')} • -{action.carbonSavedKg}kg CO₂
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-xs font-mono font-medium text-eco-400 bg-eco-950/30 px-2 py-1 rounded">
                    +{action.creditsEarned} PCC
                  </span>
                  <button
                    onClick={() => onRemove(log.id)}
                    className="text-surface-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                    aria-label="Remove log"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {logs.length > 10 && (
         <div className="p-3 text-center border-t border-surface-800">
           <span className="text-xs text-surface-400">Showing 10 most recent logs of {logs.length}</span>
         </div>
      )}
    </div>
  );
});
