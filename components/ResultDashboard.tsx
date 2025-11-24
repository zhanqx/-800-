import React from 'react';
import { AnalysisResult } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { CheckCircle2, AlertCircle, Lightbulb, TrendingUp, Hash } from 'lucide-react';

interface ResultDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const ResultDashboard: React.FC<ResultDashboardProps> = ({ result, onReset }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100 border-green-200';
    if (score >= 60) return 'bg-yellow-100 border-yellow-200';
    return 'bg-red-100 border-red-200';
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in pb-12">
      
      {/* Header / Reset */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">诊断报告</h2>
        <button 
          onClick={onReset}
          className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          诊断其他账号
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Score & Chart */}
        <div className="space-y-8 lg:col-span-1">
          {/* Overall Score Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500" />
            <h3 className="text-gray-500 text-sm uppercase tracking-widest font-semibold mb-4">综合评分</h3>
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  className="text-gray-100"
                  strokeWidth="12"
                  stroke="currentColor"
                  fill="transparent"
                  r="88"
                  cx="96"
                  cy="96"
                />
                <circle
                  className={getScoreColor(result.overallScore)}
                  strokeWidth="12"
                  strokeDasharray={553}
                  strokeDashoffset={553 - (553 * result.overallScore) / 100}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="88"
                  cx="96"
                  cy="96"
                />
              </svg>
              <span className={`absolute text-6xl font-black ${getScoreColor(result.overallScore)}`}>
                {result.overallScore}
              </span>
            </div>
            <p className="mt-6 text-gray-600 leading-relaxed italic text-sm">
              "{result.summary}"
            </p>
          </div>

          {/* Radar Chart */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 h-80">
             <h4 className="text-center font-semibold text-gray-700 mb-2">五维能力分析</h4>
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.categories}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="name" tick={{ fill: '#4b5563', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="得分"
                    dataKey="score"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="#818cf8"
                    fillOpacity={0.4}
                  />
                  <Tooltip />
                </RadarChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Detailed Analysis */}
        <div className="space-y-8 lg:col-span-2">
          
          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-800">核心亮点</h3>
              </div>
              <ul className="space-y-3">
                {result.strengths.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100">
              <div className="flex items-center gap-2 mb-4">
                 <div className="p-2 bg-red-100 rounded-lg text-red-600">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-800">改进空间</h3>
              </div>
              <ul className="space-y-3">
                {result.weaknesses.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actionable Tips */}
          <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
            <div className="flex items-center gap-2 mb-4">
               <div className="p-2 bg-white rounded-lg text-indigo-600 shadow-sm">
                  <Lightbulb className="w-5 h-5" />
               </div>
               <h3 className="font-bold text-indigo-900">立刻执行的建议 (Action Plan)</h3>
            </div>
            <div className="grid gap-3">
              {result.actionableTips.map((tip, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-indigo-50 shadow-sm flex gap-4">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-gray-700 text-sm">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Category Deep Dives */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 mb-4">维度详细解读</h3>
             <div className="space-y-4">
               {result.categories.map((cat, i) => (
                 <div key={i} className="border-b border-gray-50 last:border-0 pb-4 last:pb-0">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">{cat.name}</span>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getScoreBg(cat.score)} ${getScoreColor(cat.score)}`}>
                        {cat.score}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2">
                       <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${cat.score}%` }}></div>
                    </div>
                    <p className="text-sm text-gray-500">{cat.feedback}</p>
                 </div>
               ))}
             </div>
          </div>

          {/* Viral Post Ideas */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-white rounded-lg text-purple-600 shadow-sm">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-purple-900">爆款选题创意</h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {result.viralPostIdeas.map((idea, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-800 mb-2">{idea.title}</h4>
                  <p className="text-gray-600 text-sm mb-3">{idea.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {idea.hashtags.map((tag, t) => (
                      <span key={t} className="flex items-center text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded-md">
                        <Hash className="w-3 h-3 mr-0.5" />
                        {tag.replace('#', '')}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};