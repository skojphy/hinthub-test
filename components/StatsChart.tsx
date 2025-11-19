import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Theme } from '../types';

interface StatsChartProps {
  themes: Theme[];
  aiStats: any;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const StatsChart: React.FC<StatsChartProps> = ({ themes, aiStats }) => {
  // Derive real data from themes
  const difficultyData = themes.reduce((acc: any[], theme) => {
    const existing = acc.find(i => i.name === theme.difficulty);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: theme.difficulty, value: 1 });
    }
    return acc;
  }, []);

  const hintsPerTheme = themes.map(t => ({
    name: t.name.length > 15 ? t.name.substring(0, 12) + '...' : t.name,
    hints: t.hints.length,
    players: t.max_players
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-bold mb-4 text-cyan-400 font-orbitron">Difficulty Distribution</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={difficultyData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {difficultyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-bold mb-4 text-cyan-400 font-orbitron">Hints & Capacity per Room</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hintsPerTheme}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
              <Bar dataKey="hints" fill="#82ca9d" name="Total Hints" radius={[4, 4, 0, 0]} />
              <Bar dataKey="players" fill="#8884d8" name="Max Players" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insight Section */}
      {aiStats && (
        <div className="col-span-1 lg:col-span-2 bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl border border-cyan-900/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <div className="w-32 h-32 bg-cyan-500 rounded-full blur-3xl"></div>
            </div>
            <h3 className="text-xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-orbitron">
                AI Operational Analysis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-400 uppercase">Completion Rate</p>
                    <p className="text-2xl font-bold text-green-400">{(aiStats.completion_rate * 100).toFixed(1)}%</p>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-400 uppercase">Avg Request Time</p>
                    <p className="text-2xl font-bold text-yellow-400">{aiStats.avg_hint_request_time}</p>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700 md:col-span-2">
                    <p className="text-xs text-slate-400 uppercase">Most Requested Hint</p>
                    <p className="text-lg font-medium text-white truncate">{aiStats.most_used_hint}</p>
                    <p className="text-xs text-slate-500 mt-1">{aiStats.difficulty_analysis}</p>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default StatsChart;