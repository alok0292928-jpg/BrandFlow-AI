
import React, { useState, useEffect } from 'react';
import { PostCreator } from './components/PostCreator';
import { PostList } from './components/PostList';
import { Dashboard } from './components/Dashboard';
import { GeneratedPost, UserProfile } from './types';
import { auth, db } from './services/firebaseService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'analytics' | 'history'>('create');
  const [posts, setPosts] = useState<GeneratedPost[]>([]);
  const [user, setUser] = useState<UserProfile | null>(auth.getCurrentUser());

  useEffect(() => {
    // Listen for auth changes
    const unsubscribe = auth.onAuthUpdate((updatedUser) => {
      setUser(updatedUser);
      if (updatedUser) {
        setPosts(db.getPosts());
      } else {
        setPosts([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const loggedUser = await auth.signInWithGoogle();
      setUser(loggedUser);
    } catch (err) {
      console.error("Login failed:", err);
      alert("Authentication failed. Please check your browser's popup blocker.");
    }
  };

  const handleLogout = async () => {
    await auth.signOut();
    setUser(null);
    setPosts([]);
  };

  const refreshData = () => {
    setPosts(db.getPosts());
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/20 to-purple-950/20 pointer-events-none" />
        <div className="glass p-12 rounded-[3rem] shadow-2xl max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500 relative z-10 border-white/5">
          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/30">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white mb-3 tracking-tight">BrandFlow <span className="text-indigo-500">AI</span></h1>
            <p className="text-slate-400 text-lg">Your Autonomous Personal Branding Engine.</p>
          </div>
          <button 
            onClick={handleLogin}
            className="w-full py-4 bg-white hover:bg-slate-100 text-slate-900 rounded-[1.5rem] font-bold text-lg flex items-center justify-center space-x-3 transition-all transform hover:scale-[1.02] shadow-xl shadow-white/5 active:scale-[0.98]"
          >
            <img src="https://www.google.com/favicon.ico" className="w-6 h-6" alt="Google" />
            <span>Enter the Platform</span>
          </button>
          <div className="pt-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold bg-slate-800/50 py-2 rounded-full inline-block px-4">Secure B2B Protocol Activated</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-[#020617]">
      <header className="sticky top-0 z-50 glass border-b border-white/5 py-4 px-6 mb-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => setActiveTab('create')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight hidden sm:block">BrandFlow</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/50 p-1 rounded-full border border-white/5">
            <button onClick={() => setActiveTab('create')} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'create' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>Engine</button>
            <button onClick={() => setActiveTab('history')} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>Vault</button>
            <button onClick={() => setActiveTab('analytics')} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>Insights</button>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-none">{user.name}</p>
              <p className="text-[10px] text-slate-500 font-medium">{user.email}</p>
            </div>
            <div className="relative group">
              <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-full border border-indigo-500/50 cursor-pointer" />
              <button 
                onClick={handleLogout}
                className="absolute -bottom-1 -right-1 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                title="Logout"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {activeTab === 'create' && (
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <h2 className="text-5xl font-black text-white mb-4 tracking-tight">Post Like a <span className="text-indigo-500">Pro</span>.</h2>
              <p className="text-slate-400 text-xl max-w-xl mx-auto">Transform your raw expertise into scheduled, data-backed viral content.</p>
            </div>
            <PostCreator userId={user.uid} onPostGenerated={(p) => { setPosts([p, ...posts]); setActiveTab('history'); }} clonedContext={user.clonedTone} />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-black text-white tracking-tight">Strategy Vault</h2>
                <p className="text-slate-500 mt-1">Your brand legacy, organized and ready for deployment.</p>
              </div>
              <span className="glass px-4 py-2 rounded-2xl text-slate-300 text-sm font-bold border-white/5">{posts.length} entries</span>
            </div>
            <PostList posts={posts} onUpdate={refreshData} />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="animate-in fade-in duration-500">
            <div className="mb-10 text-center md:text-left">
              <h2 className="text-4xl font-black text-white tracking-tight">Market Insights</h2>
              <p className="text-slate-500">Algorithmic predictions based on {user.industry} benchmarks.</p>
            </div>
            <Dashboard />
          </div>
        )}
      </main>

      <div className="md:hidden fixed bottom-6 left-6 right-6 glass border border-white/5 p-4 flex justify-around items-center z-50 rounded-[2rem] shadow-2xl backdrop-blur-2xl">
        <button onClick={() => setActiveTab('create')} className={`p-3 rounded-2xl transition-all ${activeTab === 'create' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
        <button onClick={() => setActiveTab('history')} className={`p-3 rounded-2xl transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg></button>
        <button onClick={() => setActiveTab('analytics')} className={`p-3 rounded-2xl transition-all ${activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg></button>
      </div>
    </div>
  );
};

export default App;
