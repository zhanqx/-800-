import React from 'react';
import { AccountListing, Category } from '../types';
import { Search, Star, Filter } from 'lucide-react';

interface HomeDiscoveryProps {
  accounts: AccountListing[];
  onSelectAccount: (id: string) => void;
  selectedCategory: Category | 'ALL';
  setSelectedCategory: (c: Category | 'ALL') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const HomeDiscovery: React.FC<HomeDiscoveryProps> = ({
  accounts,
  onSelectAccount,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery
}) => {
  const filteredAccounts = accounts.filter(acc => {
    const matchesCategory = selectedCategory === 'ALL' || acc.category === selectedCategory;
    const matchesSearch = acc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          acc.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          acc.tags.some(t => t.includes(searchQuery));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Search Section */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-extrabold mb-2">发现宝藏博主，避雷注水账号</h1>
        <p className="text-indigo-100 mb-6 text-sm md:text-base">全网最真实的社交媒体账号评价社区</p>
        
        <div className="relative max-w-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索博主名字、抖音号、关键词..."
            className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-indigo-300 outline-none shadow-lg"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-indigo-600" />
          <h2 className="font-bold text-gray-800">热门分区</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${
              selectedCategory === 'ALL'
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            全部
          </button>
          {Object.values(Category).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Account List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAccounts.map(account => (
          <div 
            key={account.id} 
            onClick={() => onSelectAccount(account.id)}
            className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full"
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                   <div className="w-14 h-14 rounded-full bg-gray-100 flex-shrink-0 overflow-hidden border-2 border-white shadow-sm">
                      {account.avatarUrl ? (
                        <img src={account.avatarUrl} alt={account.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-indigo-100 text-indigo-500 font-bold text-xl">
                          {account.name[0]}
                        </div>
                      )}
                   </div>
                   <div>
                     <h3 className="font-bold text-gray-900 line-clamp-1">{account.name}</h3>
                     <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
                          {account.platform}
                        </span>
                        <span className="text-xs text-gray-400">{account.followerCount}粉丝</span>
                     </div>
                   </div>
                </div>
                <div className="flex flex-col items-end">
                   <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-sm font-bold text-amber-700">{account.overallRating}</span>
                   </div>
                   <span className="text-xs text-gray-400 mt-1">{account.reviewCount}条点评</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                 {account.tags.slice(0, 3).map((tag, i) => (
                   <span key={i} className="text-xs px-2 py-1 bg-gray-50 text-gray-500 rounded border border-gray-100">
                     {tag}
                   </span>
                 ))}
              </div>

              {/* Latest Review Snippet or AI Summary */}
              <div className="mt-auto bg-gray-50 p-3 rounded-xl">
                <p className="text-xs text-gray-600 line-clamp-2 italic">
                  "{account.aiAnalysis?.summary || account.reviews[0]?.content || '暂无评价'}"
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {filteredAccounts.length === 0 && (
          <div className="col-span-full text-center py-20">
            <p className="text-gray-400">没有找到匹配的账号。试着点击右下角添加一个？</p>
          </div>
        )}
      </div>
    </div>
  );
};