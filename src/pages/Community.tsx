import React from 'react';
import { MessageSquare, ThumbsUp, Share2 } from 'lucide-react';
import { ForumPost } from '../types';

export const Community: React.FC = () => {
  const posts: ForumPost[] = [
    { id: '1', author: 'Sarah J.', content: 'Used the app today during a traffic stop. The suggested response about not consenting to a search really helped de-escalate.', likes: 24, timestamp: '2h ago', tags: ['Success Story', 'Traffic'] },
    { id: '2', author: 'Mike R.', content: 'Be careful in Springfield county, officers are claiming they can search based on smell alone. Know your local precedents!', likes: 15, timestamp: '5h ago', tags: ['Alert', 'Legal'] },
  ];

  return (
    <div className="pb-24 pt-6 px-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-bold text-white">Community</h1>
           <p className="text-slate-400 text-sm">Share stories & stay informed</p>
        </div>
        <button className="bg-blue-600 p-2 rounded-full text-white shadow-lg shadow-blue-600/20">
          <MessageSquare size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="glass-panel p-5 rounded-xl">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{post.author}</p>
                  <p className="text-[10px] text-slate-500">{post.timestamp}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {post.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <p className="text-sm text-slate-200 leading-relaxed mb-4">
              {post.content}
            </p>

            <div className="flex items-center gap-6 text-slate-500">
              <button className="flex items-center gap-1.5 text-xs hover:text-blue-400 transition-colors">
                <ThumbsUp size={14} /> {post.likes}
              </button>
              <button className="flex items-center gap-1.5 text-xs hover:text-blue-400 transition-colors">
                <MessageSquare size={14} /> Comment
              </button>
              <button className="flex items-center gap-1.5 text-xs hover:text-blue-400 transition-colors ml-auto">
                <Share2 size={14} /> Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
