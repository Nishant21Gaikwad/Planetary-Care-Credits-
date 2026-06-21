import { useState, useEffect, useMemo } from 'react';
import { Action, UserLog, AVAILABLE_ACTIONS } from './types';
import { subDays, format, isSameDay, parseISO } from 'date-fns';

const STORAGE_KEY = 'pcc_logs';

export function useCarbonStore() {
  const [logs, setLogs] = useState<UserLog[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setLogs(JSON.parse(stored));
      } else {
        // Seed with some initial data for demonstration
        const today = new Date();
        const initialLogs: UserLog[] = [
          { id: 'sim_1', actionId: 'a1', timestamp: subDays(today, 1).toISOString() },
          { id: 'sim_2', actionId: 'a2', timestamp: subDays(today, 2).toISOString() },
          { id: 'sim_3', actionId: 'a5', timestamp: subDays(today, 3).toISOString() },
          { id: 'sim_4', actionId: 'a3', timestamp: subDays(today, 3).toISOString() },
          { id: 'sim_5', actionId: 'a2', timestamp: subDays(today, 4).toISOString() },
          { id: 'sim_6', actionId: 'a6', timestamp: subDays(today, 5).toISOString() },
          { id: 'sim_7', actionId: 'a1', timestamp: subDays(today, 6).toISOString() },
        ];
        setLogs(initialLogs);
      }
    } catch (e) {
      console.error('Failed to load logs', e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    }
  }, [logs, isLoaded]);

  const addLog = (actionId: string) => {
    const newLog: UserLog = {
      id: Math.random().toString(36).substring(2, 9),
      actionId,
      timestamp: new Date().toISOString(),
    };
    setLogs((prev) => [newLog, ...prev]);
  };
  
  const removeLog = (logId: string) => {
    setLogs((prev) => prev.filter(l => l.id !== logId));
  }

  // Derived calculations
  const totalCarbonSaved = useMemo(() => logs.reduce((acc, log) => {
    const action = AVAILABLE_ACTIONS.find(a => a.id === log.actionId);
    return acc + (action?.carbonSavedKg || 0);
  }, 0), [logs]);

  const totalCredits = useMemo(() => logs.reduce((acc, log) => {
    const action = AVAILABLE_ACTIONS.find(a => a.id === log.actionId);
    return acc + (action?.creditsEarned || 0);
  }, 0), [logs]);

  // Group by category for insights
  const categoryStats = useMemo(() => logs.reduce((acc, log) => {
    const action = AVAILABLE_ACTIONS.find(a => a.id === log.actionId);
    if (action) {
      acc[action.category] = (acc[action.category] || 0) + action.carbonSavedKg;
    }
    return acc;
  }, {} as Record<string, number>), [logs]);
  
  // Last 7 days chart data
  const chartData = useMemo(() => Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayLogs = logs.filter(l => isSameDay(parseISO(l.timestamp), date));
    
    let carbonSaved = 0;
    let credits = 0;
    
    dayLogs.forEach(log => {
       const act = AVAILABLE_ACTIONS.find(a => a.id === log.actionId);
       if (act) {
         carbonSaved += act.carbonSavedKg;
         credits += act.creditsEarned;
       }
    });

    return {
      date: format(date, 'MMM dd'),
      carbonSaved: Number(carbonSaved.toFixed(2)),
      credits,
    };
  }), [logs]);

  return {
    logs,
    addLog,
    removeLog,
    totalCarbonSaved,
    totalCredits,
    categoryStats,
    chartData,
    isLoaded
  };
}
