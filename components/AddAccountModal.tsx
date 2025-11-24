import React, { useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';

interface AddAccountModalProps {
  onClose: () => void;
  onAnalyze: (image: File, context: string) => Promise<void>;
  isLoading: boolean;
}

export const AddAccountModal: React.FC<AddAccountModalProps> = ({ onClose, onAnalyze, isLoading }) => {
  const [image, setImage] = useState<File | null>(null);
  const [context, setContext] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (image) {
      await onAnalyze(image, context);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">添加新账号</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
             <label className="text-sm font-bold text-gray-700 block">1. 上传账号主页截图 (必填)</label>
             <p className="text-xs text-gray-400 mb-2">AI 将自动识别名字、粉丝数和账号类型</p>
             <div className="relative border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors h-48 flex flex-col items-center justify-center text-center cursor-pointer">
               <input 
                 type="file" 
                 accept="image/*"
                 onChange={handleFileChange}
                 className="absolute inset-0 opacity-0 cursor-pointer z-10"
               />
               {image ? (
                 <div className="relative w-full h-full p-2">
                    <img src={URL.createObjectURL(image)} className="w-full h-full object-contain rounded-lg" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 text-white text-xs font-bold opacity-0 hover:opacity-100 transition-opacity">
                      点击更换
                    </div>
                 </div>
               ) : (
                 <>
                   <Upload className="w-8 h-8 text-gray-400 mb-2" />
                   <span className="text-sm text-gray-500 font-medium">点击或拖拽上传图片</span>
                 </>
               )}
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-sm font-bold text-gray-700 block">2. 补充信息 (选填)</label>
             <textarea
               value={context}
               onChange={(e) => setContext(e.target.value)}
               placeholder="例如：这是我的小号，主要发宠物视频..."
               className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-indigo-500 h-24 text-sm"
             />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!image || isLoading}
            className={`w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${
              !image || isLoading ? 'bg-gray-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                AI 正在分析并创建档案...
              </>
            ) : (
              '确认添加'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};