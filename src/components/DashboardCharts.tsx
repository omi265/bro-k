"use client";

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar
} from 'recharts';

interface ChartProps {
  netWorthData: any[];
  spendingData: any[];
  onlyNetWorth?: boolean;
  onlyRadar?: boolean;
}

export function DashboardCharts({ netWorthData, spendingData, onlyNetWorth, onlyRadar }: ChartProps) {
  if (onlyNetWorth) {
    return (
      <div className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={netWorthData}>
            <defs>
              <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis hide dataKey="date" />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '12px' }}
              itemStyle={{ color: '#7c3aed' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#7c3aed" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorNet)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (onlyRadar) {
    // Transform spending data for radar if needed or use sample if empty
    const radarData = spendingData.length > 0 
      ? spendingData.map(d => ({ subject: d.name, A: d.amount, fullMark: 1000 }))
      : [
          { subject: 'Food', A: 120, fullMark: 150 },
          { subject: 'Rent', A: 98, fullMark: 150 },
          { subject: 'Tech', A: 86, fullMark: 150 },
          { subject: 'Fun', A: 99, fullMark: 150 },
          { subject: 'Other', A: 85, fullMark: 150 },
        ];

    return (
      <div className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
            <PolarGrid stroke="#ffffff10" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 10, fontWeight: 'bold' }} />
            <Radar
              name="Spent"
              dataKey="A"
              stroke="#7c3aed"
              fill="#7c3aed"
              fillOpacity={0.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null; // Fallback
}
