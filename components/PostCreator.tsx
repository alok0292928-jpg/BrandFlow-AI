
import React, { useState } from 'react';
import { ToneType, Platform, GeneratedPost } from '../types';
import { generateBrandedContent, generateVisual } from '../services/geminiService';
import { db } from '../services/firebaseService';

interface PostCreatorProps {
  userId: string;
  onPostGenerated: (post: GeneratedPost) => void;
  clonedContext: string;
}

export const PostCreator: React.FC<PostCreatorProps> = ({ userId, onPostGenerated, clonedContext }) => {
  const [thoughts, setThoughts] = useState('');
  const [tone, setTone] = useState<ToneType>(ToneType.WITTY);
  const [platform, setPlatform] = useState<Platform>(Platform.LINKEDIN);
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [scheduleTime, setScheduleTime] = useState<string>('');

  const handleGenerate = async () => {
    if (!thoughts.trim()) return;

    setLoading(true);
    setLoadingStatus('Crafting your viral hook...');
    
    try {
      const { postContent, imagePrompt } = await generateBrandedContent(
        thoughts, 
        tone, 
        platform, 
        clonedContext
      );

      setLoadingStatus('Designing brand-consistent visuals...');
      const imageUrl = await generateVisual(imagePrompt);

      const scheduledTimestamp = scheduleTime ? new Date(scheduleTime).getTime() : undefined;

      const newPost: GeneratedPost = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        platform,
        tone,
        content: postContent,
        imagePrompt,
        imageUrl: imageUrl || undefined,
        predictionScore: Math.floor(Math.random() * 20) + 80,
        timestamp: Date.now(),
        scheduledAt: scheduledTimestamp,
        status: scheduledTimestamp ? 'scheduled' : 'draft'
      };

      await db.savePost(newPost);
      onPostGenerated(newPost);
      setThoughts('');
      setScheduleTime('');
    } catch (error) {
      console.error(error);
      alert('Content generation failed.');
    } finally {
      setLoading(false);
      setLoadingStatus('');
    }
  };

  return (
    <div className="glass p-8 rounded-3xl shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-white">BrandFlow Engine</h2>
        <div className="flex space-x-2">
          {Object.values(Platform).map(p => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${
                platform === p ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <textarea
          value={thoughts}
          onChange={(e) => setThoughts(e.target.value)}
          placeholder="Paste your raw thoughts or speak..."
          className="w-full h-40 bg-slate-900/50 border border-slate-700 rounded-2xl p-6 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
        />
        <button 
          onClick={() => setIsRecording(!isRecording)}
          className={`absolute bottom-4 right-4 p-3 rounded-full transition-all ${
            isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Schedule Publication (Optional)</label>
        <input 
          type="datetime-local" 
          value={scheduleTime}
          onChange={(e) => setScheduleTime(e.target.value)}
          className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.values(ToneType).map(t => (
          <button
            key={t}
            onClick={() => setTone(t)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
              tone === t 
                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' 
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading || !thoughts.trim()}
        className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 transition-all ${
          loading 
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] text-white'
        }`}
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
            <span>{loadingStatus}</span>
          </>
        ) : (
          <>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{scheduleTime ? 'Schedule Strategy' : 'Engineer Viral Post'}</span>
          </>
        )}
      </button>
    </div>
  );
};
