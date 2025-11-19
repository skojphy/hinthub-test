import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { Icons } from './components/Icons';
import { Theme, Hint, StoreConfig, Difficulty, HintType } from './types';
import StatsChart from './components/StatsChart';
import { geminiService } from './services/geminiService';

// Mock Initial Data
const INITIAL_THEMES: Theme[] = [
  {
    id: '1',
    name: 'The Cyberpunk Heist',
    difficulty: Difficulty.HARD,
    genre: 'Sci-Fi',
    play_time_min: 60,
    max_players: 6,
    description: 'Infiltrate the corporate servers of Arasaka Corp to steal the prototype chip before the security AI wakes up.',
    imageUrl: 'https://picsum.photos/seed/cyberpunk/400/300',
    hints: [
      { id: 'h1', title: 'Server Access', content: 'Look for the pattern on the floor tiles, it matches the keypad.', order: 1, hint_type: HintType.BASIC },
      { id: 'h2', title: 'Laser Grid', content: 'The lasers flicker every 5 seconds. Timing is key.', order: 2, hint_type: HintType.CRITICAL }
    ]
  },
  {
    id: '2',
    name: 'Haunted Manor',
    difficulty: Difficulty.NORMAL,
    genre: 'Horror',
    play_time_min: 45,
    max_players: 4,
    description: 'Escape the cursed dining room before the clock strikes midnight.',
    imageUrl: 'https://picsum.photos/seed/manor/400/300',
    hints: [
      { id: 'h3', title: 'The Portrait', content: 'The eyes of the painting follow you. Maybe check behind it?', order: 1, hint_type: HintType.BASIC }
    ]
  }
];

const Dashboard = ({ themes, aiStats, isLoadingAI, onRefreshStats }: { themes: Theme[], aiStats: any, isLoadingAI: boolean, onRefreshStats: () => void }) => (
  <div className="p-6 animate-fade-in">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-3xl font-bold text-white font-orbitron">Operations Center</h2>
        <p className="text-slate-400">Real-time escape room monitoring</p>
      </div>
      <button 
        onClick={onRefreshStats}
        disabled={isLoadingAI}
        className={`flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg transition-all ${isLoadingAI ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Icons.Lightning size={18} className={isLoadingAI ? "animate-spin" : ""} />
        {isLoadingAI ? 'Analyzing...' : 'AI Analysis'}
      </button>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-cyan-500 shadow-lg">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-400 text-sm font-medium">Active Rooms</p>
                    <h3 className="text-4xl font-bold text-white mt-2">{themes.length}</h3>
                </div>
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400">
                    <Icons.Key size={24} />
                </div>
            </div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-purple-500 shadow-lg">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-400 text-sm font-medium">Total Hints Configured</p>
                    <h3 className="text-4xl font-bold text-white mt-2">
                        {themes.reduce((acc, t) => acc + t.hints.length, 0)}
                    </h3>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                    <Icons.Hint size={24} />
                </div>
            </div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-pink-500 shadow-lg">
             <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-400 text-sm font-medium">Avg Difficulty</p>
                    <h3 className="text-4xl font-bold text-white mt-2 capitalize">
                       Normal
                    </h3>
                </div>
                <div className="p-3 bg-pink-500/20 rounded-lg text-pink-400">
                    <Icons.Chart size={24} />
                </div>
            </div>
        </div>
    </div>

    <StatsChart themes={themes} aiStats={aiStats} />
  </div>
);

const ThemesList = ({ themes, onDelete, onEdit, onAdd }: { themes: Theme[], onDelete: (id: string) => void, onEdit: (t: Theme) => void, onAdd: () => void }) => (
  <div className="p-6 animate-fade-in">
    <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white font-orbitron">Theme Management</h2>
        <button onClick={onAdd} className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-4 py-2 rounded-lg transition-all">
            <Icons.Add size={18} /> New Theme
        </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {themes.map(theme => (
        <div key={theme.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all group shadow-lg">
          <div className="h-48 bg-slate-900 relative overflow-hidden">
            <img src={theme.imageUrl} alt={theme.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-white border border-white/10">
                {theme.difficulty}
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{theme.name}</h3>
            </div>
            <div className="flex gap-4 text-sm text-slate-400 mb-4">
                <span className="flex items-center gap-1"><Icons.Time size={14} /> {theme.play_time_min} min</span>
                <span className="flex items-center gap-1"><Icons.Users size={14} /> 2-{theme.max_players}</span>
            </div>
            <p className="text-slate-400 text-sm mb-6 line-clamp-2 h-10">{theme.description}</p>
            
            <div className="flex gap-2 border-t border-slate-700 pt-4">
                <button 
                    onClick={() => onEdit(theme)}
                    className="flex-1 flex items-center justify-center gap-2 bg-slate-700 hover:bg-cyan-900/50 text-white py-2 rounded hover:text-cyan-400 transition-all text-sm font-medium"
                >
                    <Icons.Edit size={16} /> Manage
                </button>
                <button 
                    onClick={() => onDelete(theme.id)}
                    className="flex items-center justify-center px-4 bg-slate-700 hover:bg-red-900/50 text-slate-300 hover:text-red-400 rounded transition-all"
                >
                    <Icons.Delete size={16} />
                </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ThemeEditor = ({ 
    theme, 
    onSave, 
    onCancel, 
    onGenerateAI 
}: { 
    theme: Theme | null, 
    onSave: (t: Theme) => void, 
    onCancel: () => void,
    onGenerateAI: (prompt: string) => Promise<any>
}) => {
    const [formData, setFormData] = useState<Partial<Theme>>(theme || {
        name: '',
        description: '',
        difficulty: Difficulty.NORMAL,
        play_time_min: 60,
        max_players: 4,
        hints: [],
        genre: ''
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [prompt, setPrompt] = useState('');

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        const result = await onGenerateAI(prompt);
        if (result && result.generated_theme) {
             setFormData(prev => ({
                 ...prev,
                 ...result.generated_theme,
                 imageUrl: prev.imageUrl || `https://picsum.photos/seed/${result.generated_theme.genre}/400/300`
             }));
        }
        setIsGenerating(false);
    };

    const [newHint, setNewHint] = useState<Partial<Hint>>({ content: '', title: '', hint_type: HintType.BASIC });

    const addHint = () => {
        if (!newHint.content || !newHint.title) return;
        const hint: Hint = {
            id: Date.now().toString(),
            title: newHint.title,
            content: newHint.content,
            hint_type: newHint.hint_type as HintType,
            order: (formData.hints?.length || 0) + 1
        };
        setFormData(prev => ({ ...prev, hints: [...(prev.hints || []), hint] }));
        setNewHint({ content: '', title: '', hint_type: HintType.BASIC });
    };

    return (
        <div className="p-6 max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={onCancel} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors">
                    <Icons.ArrowRight className="rotate-180" />
                </button>
                <h2 className="text-2xl font-bold text-white font-orbitron">
                    {theme ? 'Edit Theme' : 'Create New Theme'}
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* AI Generator Box */}
                    <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 p-4 rounded-xl border border-purple-500/30 mb-6">
                         <label className="block text-xs font-bold text-purple-300 uppercase mb-2 flex items-center gap-2">
                            <Icons.Magic size={14} /> AI Assistant
                         </label>
                         <div className="flex gap-2">
                            <input 
                                type="text" 
                                placeholder="e.g. 'A spaceship lost in a black hole'"
                                className="flex-1 bg-slate-900/50 border border-purple-500/30 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-400"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                            />
                            <button 
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isGenerating ? 'Thinking...' : 'Generate'}
                            </button>
                         </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Theme Name</label>
                            <input 
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none transition-colors"
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                placeholder="Theme Name"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm text-slate-400 mb-1">Genre</label>
                                <input 
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                                    value={formData.genre}
                                    onChange={e => setFormData({...formData, genre: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Difficulty</label>
                                <select 
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                                    value={formData.difficulty}
                                    onChange={e => setFormData({...formData, difficulty: e.target.value as Difficulty})}
                                >
                                    {Object.values(Difficulty).map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm text-slate-400 mb-1">Play Time (min)</label>
                                <input 
                                    type="number"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                                    value={formData.play_time_min}
                                    onChange={e => setFormData({...formData, play_time_min: parseInt(e.target.value)})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Max Players</label>
                                <input 
                                    type="number"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                                    value={formData.max_players}
                                    onChange={e => setFormData({...formData, max_players: parseInt(e.target.value)})}
                                />
                            </div>
                        </div>
                         <div>
                            <label className="block text-sm text-slate-400 mb-1">Description</label>
                            <textarea 
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none h-32 resize-none"
                                value={formData.description}
                                onChange={e => setFormData({...formData, description: e.target.value})}
                            />
                        </div>
                    </div>
                </div>

                {/* Hints Sidebar */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 h-fit">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-orbitron">
                        <Icons.Hint className="text-pink-500" /> Hints Configuration
                    </h3>
                    
                    <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto pr-2">
                        {formData.hints?.map((hint, idx) => (
                            <div key={hint.id} className="bg-slate-900 p-3 rounded border border-slate-700 text-sm group">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-xs font-bold uppercase px-1.5 py-0.5 rounded ${
                                        hint.hint_type === 'emergency' ? 'bg-red-900 text-red-200' :
                                        hint.hint_type === 'critical' ? 'bg-yellow-900 text-yellow-200' :
                                        'bg-cyan-900 text-cyan-200'
                                    }`}>
                                        {hint.hint_type}
                                    </span>
                                    <button 
                                        onClick={() => setFormData(prev => ({...prev, hints: prev.hints?.filter(h => h.id !== hint.id)}))}
                                        className="text-slate-600 hover:text-red-400"
                                    >
                                        <Icons.Close size={14} />
                                    </button>
                                </div>
                                <p className="font-bold text-slate-200">{hint.title}</p>
                                <p className="text-slate-500 text-xs mt-1">{hint.content}</p>
                            </div>
                        ))}
                        {formData.hints?.length === 0 && <p className="text-slate-500 text-sm italic text-center py-4">No hints configured yet.</p>}
                    </div>

                    <div className="border-t border-slate-700 pt-4">
                        <input 
                            className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white mb-2"
                            placeholder="Hint Title"
                            value={newHint.title}
                            onChange={e => setNewHint({...newHint, title: e.target.value})}
                        />
                         <textarea 
                            className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white mb-2 resize-none"
                            placeholder="Hint Content"
                            rows={2}
                            value={newHint.content}
                            onChange={e => setNewHint({...newHint, content: e.target.value})}
                        />
                        <div className="flex gap-2 mb-4">
                            <select 
                                className="bg-slate-900 border border-slate-700 rounded text-sm text-white px-2 py-2 flex-1"
                                value={newHint.hint_type}
                                onChange={e => setNewHint({...newHint, hint_type: e.target.value as HintType})}
                            >
                                {Object.values(HintType).map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                            <button 
                                onClick={addHint}
                                className="bg-slate-700 hover:bg-slate-600 text-white px-4 rounded"
                            >
                                <Icons.Add size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

             <div className="mt-8 flex justify-end gap-4">
                <button onClick={onCancel} className="px-6 py-2 text-slate-400 hover:text-white transition-colors">Cancel</button>
                <button 
                    onClick={() => onSave(formData as Theme)}
                    className="px-8 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 transition-all"
                >
                    Save Theme
                </button>
            </div>
        </div>
    );
};

const SettingsPanel = ({ config, onUpdate }: { config: StoreConfig, onUpdate: (c: StoreConfig) => void }) => (
    <div className="p-6 animate-fade-in max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-white font-orbitron mb-8">System Customization</h2>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-8">
            <div>
                <label className="block text-sm font-bold text-white mb-3">Dashboard Theme</label>
                <div className="flex gap-4">
                    {['dark', 'light', 'custom'].map(theme => (
                         <button 
                            key={theme}
                            onClick={() => onUpdate({...config, dashboard_theme: theme as any})}
                            className={`px-6 py-3 rounded-lg border-2 capitalize font-medium transition-all ${
                                config.dashboard_theme === theme 
                                ? 'border-cyan-500 bg-cyan-500/10 text-white' 
                                : 'border-slate-700 text-slate-400 hover:border-slate-600'
                            }`}
                        >
                            {theme}
                        </button>
                    ))}
                </div>
            </div>

             <div>
                <label className="block text-sm font-bold text-white mb-3">Hint Card Style</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {['minimal', 'glass', 'retro', 'neon', 'paper'].map(style => (
                         <button 
                            key={style}
                            onClick={() => onUpdate({...config, hint_card_style: style as any})}
                            className={`px-4 py-3 rounded-lg border capitalize font-medium text-sm transition-all ${
                                config.hint_card_style === style 
                                ? 'border-pink-500 bg-pink-500/10 text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
                                : 'border-slate-700 text-slate-400 hover:border-slate-600'
                            }`}
                        >
                            {style}
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-4 bg-black/30 rounded-lg border border-slate-700 mt-8">
                <p className="text-xs text-slate-500 uppercase mb-2">Preview</p>
                <div className={`p-4 rounded-lg ${
                    config.hint_card_style === 'neon' ? 'border border-green-400 shadow-[0_0_10px_#4ade80] bg-black text-green-400 font-mono' :
                    config.hint_card_style === 'glass' ? 'bg-white/10 backdrop-blur border border-white/20 text-white' :
                    config.hint_card_style === 'paper' ? 'bg-yellow-50 text-slate-900' :
                    config.hint_card_style === 'retro' ? 'bg-amber-900 border-2 border-amber-700 text-amber-100 font-serif' :
                    'bg-slate-700 text-white'
                }`}>
                    <h4 className="font-bold">Hint #1: Locked Door</h4>
                    <p className="text-sm opacity-80 mt-1">Check the underside of the rug for a key.</p>
                </div>
            </div>
        </div>
    </div>
);

// Main Layout Component
const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-[#0f172a] text-slate-200">
      <aside className="w-20 lg:w-64 border-r border-slate-800 bg-slate-900/50 backdrop-blur-md flex flex-col fixed h-full z-10 transition-all duration-300">
        <div className="p-6 flex items-center justify-center lg:justify-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
             <Icons.Key className="text-white" size={20} />
          </div>
          <span className="font-orbitron font-bold text-xl text-white hidden lg:block tracking-wider">ESCAP.OS</span>
        </div>

        <nav className="mt-8 flex-1 px-4 space-y-2">
            {[
                { to: '/', icon: Icons.Dashboard, label: 'Dashboard' },
                { to: '/themes', icon: Icons.Theme, label: 'Themes' },
                { to: '/settings', icon: Icons.Settings, label: 'Settings' },
            ].map(link => (
                 <NavLink 
                    key={link.to}
                    to={link.to} 
                    className={({ isActive }) => `
                        flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
                        ${isActive 
                            ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-500/30' 
                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        }
                    `}
                >
                    <link.icon size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="hidden lg:block font-medium">{link.label}</span>
                </NavLink>
            ))}
        </nav>
        
        <div className="p-4 text-xs text-slate-600 text-center lg:text-left hidden lg:block">
            v2.5.0-beta
        </div>
      </aside>

      <main className="flex-1 ml-20 lg:ml-64 relative overflow-x-hidden">
         {/* Decorative Background Elements */}
         <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
             <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"></div>
             <div className="absolute bottom-[-10%] left-[10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]"></div>
         </div>
         
         <div className="relative z-10">
             {children}
         </div>
      </main>
    </div>
  );
};

const App = () => {
  const [themes, setThemes] = useState<Theme[]>(INITIAL_THEMES);
  const [storeConfig, setStoreConfig] = useState<StoreConfig>({
      primary_color: '#06b6d4',
      secondary_color: '#8b5cf6',
      dashboard_theme: 'dark',
      hint_card_style: 'neon'
  });
  
  // AI Stats State
  const [aiStats, setAiStats] = useState<any>(null);
  const [isStatsLoading, setIsStatsLoading] = useState(false);

  // Editor State
  const [editingTheme, setEditingTheme] = useState<Theme | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  // Effects
  useEffect(() => {
      // Initial Stats Load
      fetchStats();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchStats = async () => {
      setIsStatsLoading(true);
      try {
          const response = await geminiService.getDashboardStats(themes);
          if (response.result && response.result.stats) {
              setAiStats(response.result.stats);
          }
      } catch (e) {
          console.error(e);
      } finally {
          setIsStatsLoading(false);
      }
  };

  const handleSaveTheme = (theme: Theme) => {
      if (editingTheme) {
          setThemes(prev => prev.map(t => t.id === theme.id ? theme : t));
      } else {
          setThemes(prev => [...prev, { ...theme, id: Date.now().toString(), imageUrl: theme.imageUrl || `https://picsum.photos/seed/${theme.name}/400/300` }]);
      }
      setIsEditorOpen(false);
      setEditingTheme(null);
  };

  const handleDeleteTheme = (id: string) => {
      setThemes(prev => prev.filter(t => t.id !== id));
  };

  const handleOpenEditor = (theme?: Theme) => {
      setEditingTheme(theme || null);
      setIsEditorOpen(true);
  };

  const handleAIGeneration = async (prompt: string) => {
      const response = await geminiService.generateThemeIdea(prompt);
      return response.result;
  };

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={
            <Dashboard 
                themes={themes} 
                aiStats={aiStats} 
                isLoadingAI={isStatsLoading} 
                onRefreshStats={fetchStats} 
            />
          } />
          <Route path="/themes" element={
            isEditorOpen ? (
                <ThemeEditor 
                    theme={editingTheme} 
                    onSave={handleSaveTheme} 
                    onCancel={() => setIsEditorOpen(false)}
                    onGenerateAI={handleAIGeneration}
                />
            ) : (
                <ThemesList 
                    themes={themes} 
                    onDelete={handleDeleteTheme} 
                    onEdit={handleOpenEditor} 
                    onAdd={() => handleOpenEditor()} 
                />
            )
          } />
          <Route path="/settings" element={
            <SettingsPanel config={storeConfig} onUpdate={setStoreConfig} />
          } />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;