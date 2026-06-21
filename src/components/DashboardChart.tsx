import { memo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '../types';

interface ChartProps {
  data: ChartDataPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-900 border border-surface-700 p-3 rounded-xl shadow-xl">
        <p className="text-surface-50 font-medium mb-1">{label}</p>
        <p className="text-eco-400 text-sm font-mono">
          {payload[0].value} kg CO₂ saved
        </p>
        <p className="text-surface-300 text-xs font-mono">
          {payload[1].value} PCC Earned
        </p>
      </div>
    );
  }
  return null;
};

export const DashboardChart = memo(({ data }: ChartProps) => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 0,
            left: -20,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4ADE80" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4ADE80" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="#71717A" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis 
            stroke="#71717A" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}kg`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="carbonSaved" 
            stroke="#4ADE80" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorCarbon)" 
          />
          <Area 
            type="monotone" 
            dataKey="credits" 
            stroke="transparent" 
            fill="transparent" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});
