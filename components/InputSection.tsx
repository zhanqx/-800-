import React, { useCallback, useState } from 'react';
import { Upload, X, MessageSquare, Monitor, Smile, Frown, Zap } from 'lucide-react';
import { Platform, ToneMode } from '../types';

interface InputSectionProps {
  platform: Platform;
  setPlatform: (p: Platform) => void;
  tone: ToneMode;
  setTone: (t: ToneMode) => void;
  contextText: string;
  setContextText: (t: string) => void;
  images: File[];
  setImages: (f: File[]) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({
  platform,
  setPlatform,
  tone,
  setTone,
  contextText,
  setContextText,
  images,
  setImages,
  onAnalyze,
  isLoading
}) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files).filter((file: File) => file.type.startsWith('image/'));
      setImages([...images, ...newFiles]);
    }
  }, [images, setImages]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
       const newFiles = Array.from(e.target.files).filter((file: File) => file.type.startsWith('image/'));
       setImages([...images, ...newFiles]);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const toneIcons: Record<ToneMode, React.ReactNode> = {
    [ToneMode.PROFESSIONAL]: <Monitor className="w-4 h-4" />,
    [ToneMode.CONSTRUCTIVE]: <MessageSquare className="w-4 h-4" />,
    [ToneMode.ROAST]: <Frown className="w-4 h-4" />,
    [ToneMode.FAN]: <Smile className="w-4 h-4" />
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
      
      {/* Platform Selection */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wider">1. 选择账号平台</label>
        <div className="flex flex-wrap gap-3">
          {Object.values(Platform).map((p) => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                platform === p
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Tone Selection */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wider">2. 选择点评风格</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.values(ToneMode).map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border ${
                tone === t
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
              }`}
            >
              {toneIcons[t]}
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Upload Section */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wider">3. 上传账号主页/笔记截图</label>
        <div
          className={`relative h-48 flex flex-col items-center justify-center border-2 border-dashed rounded-2xl transition-all duration-200 ${
            dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            id="file-upload"
            type="file"
            multiple
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={handleChange}
          />
          <div className="flex flex-col items-center pointer-events-none">
            <Upload className={`w-10 h-10 mb-3 ${dragActive ? 'text-indigo-600' : 'text-gray-400'}`} />
            <p className="text-gray-600 font-medium">拖拽图片到这里</p>
            <p className="text-gray-400 text-sm mt-1">或者点击上传</p>
          </div>
        </div>

        {/* Image Previews */}
        {images.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-4">
            {images.map((file, idx) => (
              <div key={idx} className="relative group w-24 h-24 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeImage(idx)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Context Input */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wider">4. 补充背景信息 (选填)</label>
        <textarea
          value={contextText}
          onChange={(e) => setContextText(e.target.value)}
          placeholder="例如：我的目标受众是大学生，主要想带货美妆产品..."
          className="w-full h-24 p-4 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-none transition-colors text-gray-700 placeholder-gray-400 bg-gray-50"
        />
      </div>

      {/* Action Button */}
      <div className="pt-4">
        <button
          onClick={onAnalyze}
          disabled={isLoading || (images.length === 0 && contextText.length < 10)}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-lg ${
            isLoading || (images.length === 0 && contextText.length < 10)
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-indigo-500/30 hover:scale-[1.01] active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              正在 AI 诊断中...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              开始诊断
            </>
          )}
        </button>
        {(images.length === 0 && contextText.length < 10) && (
          <p className="text-center text-red-400 text-xs mt-3">请至少上传一张截图或填写详细的背景信息。</p>
        )}
      </div>

    </div>
  );
};