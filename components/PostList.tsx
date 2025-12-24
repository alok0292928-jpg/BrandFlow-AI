
import React, { useState } from 'react';
import { GeneratedPost } from '../types';
import { db } from '../services/firebaseService';

interface PostListProps {
  posts: GeneratedPost[];
  onUpdate: () => void;
}

export const PostList: React.FC<PostListProps> = ({ posts, onUpdate }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (post: GeneratedPost) => {
    navigator.clipboard.writeText(post.content);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePublishNow = async (post: GeneratedPost) => {
    await db.updatePostStatus(post.id, 'published');
    onUpdate();
  };

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 glass rounded-3xl text-slate-500">
        <p>Your content library is empty.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {posts.map(post => (
        <div key={post.id} className="glass rounded-3xl overflow-hidden shadow-2xl border-l-4 border-indigo-500 flex flex-col md:flex-row">
          <div className="p-8 flex-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <span className="bg-indigo-600/20 text-indigo-400 px-3 py-1 rounded-full text-xs font-bold uppercase">
                  {post.platform}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  post.status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 
                  post.status === 'scheduled' ? 'bg-amber-500/10 text-amber-400' : 
                  'bg-slate-500/10 text-slate-400'
                }`}>
                  {post.status}
                </span>
              </div>
              {post.scheduledAt && post.status === 'scheduled' && (
                <div className="flex items-center text-amber-400 text-xs font-medium">
                  <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(post.scheduledAt).toLocaleString()}
                </div>
              )}
            </div>
            
            <p className="whitespace-pre-wrap text-slate-200 leading-relaxed text-lg mb-6">
              {post.content}
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => handleCopy(post)}
                className={`flex-1 min-w-[120px] py-3 rounded-xl font-medium transition-all flex items-center justify-center space-x-2 ${
                  copiedId === post.id ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                <span>{copiedId === post.id ? 'Copied!' : 'Copy Text'}</span>
              </button>
              
              {post.status !== 'published' && (
                <button 
                  onClick={() => handlePublishNow(post)}
                  className="flex-1 min-w-[120px] bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-medium transition-all"
                >
                  Publish Now
                </button>
              )}
              
              <button 
                onClick={async () => { await db.deletePost(post.id); onUpdate(); }}
                className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {post.imageUrl && (
            <div className="w-full md:w-80 h-80 relative group shrink-0">
              <img src={post.imageUrl} alt="Visual" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6 text-white text-xs text-center italic">
                {post.imagePrompt}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
