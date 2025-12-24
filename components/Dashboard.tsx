
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell 
} from 'recharts';

const data = [
  { name: 'Mon', engagement: 4000, predicted: 4400 },
  { name: 'Tue', engagement: 3000, predicted: 3200 },
  { name: 'Wed', engagement: 2000, predicted: 2800 },
  { name: 'Thu', engagement: 2780, predicted: 3908 },
  { name: 'Fri', engagement: 1890, predicted: 4800 },
  { name: 'Sat', engagement: 2390, predicted: 3800 },
  { name: 'Sun', engagement: 3490, predicted: 4300 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Total Reach</h3>
          <p className="text-3xl font-bold text-white">124.8K</p>
          <span className="text-emerald-400 text-sm">↑ 12% vs last month</span>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Avg. Viral Score</h3>
          <p className="text-3xl font-bold text-white">8.4/10</p>
          <span className="text-blue-400 text-sm">Consistent High Performance</span>
        </div>
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Follower Growth</h3>
          <p className="text-3xl font-bold text-white">+1,240</p>
          <span className="text-emerald-400 text-sm">↑ 4% growth rate</span>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl h-[400px]">
        <h3 className="text-lg font-semibold mb-4 text-white">Performance Prediction Engine</h3>
        <ResponsiveContainer width="100%" height="90%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              itemStyle={{ color: '#f8fafc' }}
            />
            <Area type="monotone" dataKey="engagement" stroke="#818cf8" fillOpacity={1} fill="url(#colorEngage)" strokeWidth={3} />
            <Area type="monotone" dataKey="predicted" stroke="#c084fc" fill="transparent" strokeDasharray="5 5" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
