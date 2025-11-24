import React, { useState } from 'react';
import { X, Star } from 'lucide-react';

interface ReviewModalProps {
  onClose: () => void;
  onSubmit: (rating: number, content: string, tags: string[]) => void;
  accountName: string;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ onClose, onSubmit, accountName }) => {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [tagsInput, setTagsInput] = useState("");

  const handleSubmit = () => {
    if (rating > 0 && content.length > 5) {
      const tags = tagsInput.split(/[,，\s]+/).filter(t => t.length > 0);
      onSubmit(rating, content, tags);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">评价 <span className="text-indigo-600">{accountName}</span></h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center gap-2 py-4">
             <div className="flex gap-2">
               {[1, 2, 3, 4, 5].map((star) => (
                 <button
                   key={star}
                   onMouseEnter={() => setRating(star)}
                   onClick={() => setRating(star)}
                   className="transition-transform hover:scale-110"
                 >
                   <Star 
                     className={`w-10 h-10 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} 
                   />
                 </button>
               ))}
             </div>
             <span className="text-sm text-gray-500 font-medium">
               {rating === 0 ? "点击星星打分" : rating === 5 ? "力荐！" : rating === 1 ? "避雷！" : "一般般"}
             </span>
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2">你的评价</label>
             <textarea 
               value={content}
               onChange={(e) => setContent(e.target.value)}
               className="w-full h-32 p-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
               placeholder="写下你的真实感受，对其他用户有帮助吗？"
             />
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2">添加标签 (用空格分隔)</label>
             <input 
               type="text"
               value={tagsInput}
               onChange={(e) => setTagsInput(e.target.value)}
               className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
               placeholder="例如：干货多 颜值高 广告多"
             />
          </div>

          <button 
            onClick={handleSubmit}
            disabled={rating === 0 || content.length < 5}
            className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
              rating === 0 || content.length < 5 
                ? 'bg-gray-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg'
            }`}
          >
            提交评价
          </button>
        </div>
      </div>
    </div>
  );
};