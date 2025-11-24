import React, { useState, useMemo } from 'react';
import { AuditRecord, Platform } from '../types';
import { Search, Filter, Calendar, Star, ArrowRight } from 'lucide-react';

interface AuditSearchProps {
  history: AuditRecord[];
  onViewResult: (record: AuditRecord) => void;
}

export const AuditSearch: React.FC<AuditSearchProps> = ({ history, onViewResult }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('ALL');
  const [minScore, setMinScore] = useState<number>(0);

  const filteredHistory = useMemo(() => {
    return history.filter(item => {
      const matchesSearch = 
        item.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.result.categories.some(c => c.feedback.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesPlatform = selectedPlatform === 'ALL' || item.platform === selectedPlatform;
      const matchesScore = item.score >= minScore;

      return matchesSearch && matchesPlatform && matchesScore;
    });
  }, [history, searchTerm, selectedPlatform, minScore]);

  return (
    <div className="max-w-6xl mx-auto animate-fade-in space-y-6">
      
      {/* Search & Filter Bar */}
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
           <div className="relative w-full md:w-1/2">
             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
             <input
               type="text"
               placeholder="搜索账号名称、关键词..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all bg-gray-50 focus:bg-white"
             />
           </div>
           <div className="flex gap-3 w-full md:w-auto overflow-x-auto">
             <select 
               value={selectedPlatform}
               onChange={(e) => setSelectedPlatform(e.target.value)}
               className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium focus:border-indigo-500 outline-none cursor-pointer"
             >
               <option value="ALL">所有平台</option>
               {Object.values(Platform).map(p => (
                 <option key={p} value={p}>{p}</option>
               ))}
             </select>
             
             <select
               value={minScore}
               onChange={(e) => setMinScore(Number(e.target.value))}
               className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium focus:border-indigo-500 outline-none cursor-pointer"
             >
               <option value={0}>全部分数</option>
               <option value={60}>60分以上</option>
               <option value={80}>80分以上</option>
               <option value={90}>90分以上</option>
             </select>
           </div>
        </div>
        
        <div className="text-xs text-gray-400 flex items-center gap-1">
          <Filter className="w-3 h-3" />
          找到 {filteredHistory.length} 条记录
        </div>
      </div>

      {/* Results List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredHistory.length > 0 ? (
           filteredHistory.map((record) => (
             <div key={record.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group" onClick={() => onViewResult(record)}>
               <div className="flex justify-between items-start mb-4">
                 <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-bold text-gray-600 mb-2">
                      {record.platform}
                    </span>
                    <h3 className="font-bold text-gray-800 text-lg truncate max-w-[200px]">{record.accountName}</h3>
                 </div>
                 <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg ${
                    record.score >= 80 ? 'bg-green-100 text-green-600' : record.score >= 60 ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
                 }`}>
                   {record.score}
                 </div>
               </div>
               
               <p className="text-gray-600 text-sm line-clamp-2 mb-4 h-10">
                 {record.summary}
               </p>

               <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs text-gray-400">
                 <div className="flex items-center gap-4">
                   <span className="flex items-center gap-1">
                     <Calendar className="w-3 h-3" />
                     {new Date(record.date).toLocaleDateString('zh-CN')}
                   </span>
                   <span className="flex items-center gap-1">
                     <Star className="w-3 h-3" />
                     {record.tone}
                   </span>
                 </div>
                 <div className="text-indigo-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    查看详情 <ArrowRight className="w-3 h-3" />
                 </div>
               </div>
             </div>
           ))
        ) : (
          <div className="col-span-1 md:col-span-2 text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed">
             <div className="text-gray-300 mb-4">
               <Search className="w-12 h-12 mx-auto" />
             </div>
             <h3 className="text-lg font-medium text-gray-600">没有找到相关记录</h3>
             <p className="text-gray-400 text-sm">试着调整搜索关键词或筛选条件</p>
          </div>
        )}
      </div>
    </div>
  );
};