import React from 'react';
import { AccountListing } from '../types';
import { Star, MessageSquare, ThumbsUp, ShieldCheck, AlertTriangle, ArrowLeft, Bot } from 'lucide-react';

interface AccountDetailProps {
  account: AccountListing;
  onBack: () => void;
  onAddReview: () => void;
}

export const AccountDetail: React.FC<AccountDetailProps> = ({ account, onBack, onAddReview }) => {
  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <button onClick={onBack} className="mb-4 flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> 返回列表
      </button>

      {/* Account Info Card */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-100 flex-shrink-0 border-4 border-white shadow-md overflow-hidden">
             {account.avatarUrl ? (
                <img src={account.avatarUrl} alt={account.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-400 text-3xl font-bold">
                  {account.name[0]}
                </div>
              )}
          </div>
          
          <div className="flex-1">
             <div className="flex justify-between items-start">
               <div>
                 <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{account.name}</h1>
                 <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                    <span className="px-2 py-0.5 rounded bg-gray-100 font-medium">{account.platform}</span>
                    <span>{account.category}</span>
                    <span className="text-gray-400">|</span>
                    <span>{account.followerCount} 粉丝</span>
                    <span className="text-gray-400">|</span>
                    <span>ID: {account.handle}</span>
                 </div>
               </div>
               <div className="text-center bg-amber-50 px-4 py-2 rounded-2xl">
                  <div className="text-3xl font-black text-amber-500">{account.overallRating}</div>
                  <div className="flex text-amber-400 text-xs justify-center gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3 h-3 ${s <= account.overallRating ? 'fill-current' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <div className="text-xs text-amber-700 mt-1">{account.reviewCount}人点评</div>
               </div>
             </div>

             <p className="text-gray-600 text-sm leading-relaxed mb-4">{account.description}</p>
             
             <div className="flex flex-wrap gap-2">
               {account.tags.map((tag, i) => (
                 <span key={i} className="px-3 py-1 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-600">
                   {tag}
                 </span>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* AI Diagnosis Section */}
      {account.aiAnalysis && (
        <div className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white rounded-3xl p-6 md:p-8 shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-white opacity-5 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
          
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <Bot className="w-6 h-6 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold">AI 深度测评</h2>
              <p className="text-indigo-200 text-xs">基于账号内容大数据的客观分析</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
             <div>
               <p className="text-lg leading-relaxed font-light italic mb-6 text-indigo-50 border-l-4 border-indigo-400 pl-4">
                 "{account.aiAnalysis.summary}"
               </p>
               <div className="flex items-center gap-4 text-sm font-medium">
                  <span className="text-indigo-300">商业价值指数:</span>
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${account.aiAnalysis.commercialValue}%` }}></div>
                  </div>
                  <span className="text-white">{account.aiAnalysis.commercialValue}/100</span>
               </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/5">
                   <div className="flex items-center gap-2 text-green-300 mb-2 font-bold">
                     <ShieldCheck className="w-4 h-4" /> 值得关注
                   </div>
                   <ul className="space-y-2 text-indigo-50">
                     {account.aiAnalysis.strengths.map((s, i) => <li key={i}>• {s}</li>)}
                   </ul>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/5">
                   <div className="flex items-center gap-2 text-red-300 mb-2 font-bold">
                     <AlertTriangle className="w-4 h-4" /> 需要避雷
                   </div>
                   <ul className="space-y-2 text-indigo-50">
                     {account.aiAnalysis.weaknesses.map((w, i) => <li key={i}>• {w}</li>)}
                   </ul>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Community Reviews */}
      <div className="bg-white rounded-t-3xl border-t border-gray-100 p-6 md:p-8 min-h-[400px]">
         <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              网友辣评 ({account.reviews.length})
            </h2>
            <button 
              onClick={onAddReview}
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all"
            >
              写点评
            </button>
         </div>

         <div className="space-y-6">
           {account.reviews.map(review => (
             <div key={review.id} className="border-b border-gray-50 last:border-0 pb-6">
                <div className="flex justify-between items-start mb-3">
                   <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                        {review.userAvatar && <img src={review.userAvatar} className="w-full h-full object-cover" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                           <span className="font-bold text-gray-800 text-sm">{review.userName}</span>
                           {review.isAiGenerated && (
                             <span className="text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-100 px-1.5 py-0.5 rounded">AI 初始评</span>
                           )}
                        </div>
                        <div className="flex text-amber-400 text-xs gap-0.5 mt-0.5">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-current' : 'text-gray-200'}`} />
                          ))}
                        </div>
                      </div>
                   </div>
                   <span className="text-xs text-gray-400">{review.date}</span>
                </div>
                
                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  {review.content}
                </p>
                
                <div className="flex items-center gap-4">
                  {review.tags.length > 0 && (
                    <div className="flex gap-2">
                      {review.tags.map((t, i) => (
                        <span key={i} className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="ml-auto flex items-center gap-1 text-gray-400 text-xs hover:text-indigo-600 cursor-pointer transition-colors">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    {review.likes > 0 && <span>{review.likes}</span>}
                  </div>
                </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
};