import React, { useState, useEffect } from 'react';
import { AppState, Platform, Category, AccountListing, Review, UserProfile } from './types';
import { analyzeAccountImage } from './services/geminiService';
import { HomeDiscovery } from './components/HomeDiscovery';
import { AccountDetail } from './components/AccountDetail';
import { UserProfile as UserProfileComponent } from './components/UserProfile';
import { AddAccountModal } from './components/AddAccountModal';
import { ReviewModal } from './components/ReviewModal';
import { Sparkles, Home, UserCircle, PlusCircle } from 'lucide-react';

// Mock Data
const MOCK_ACCOUNTS: AccountListing[] = [
  {
    id: '1',
    name: '李佳琦Austin',
    handle: 'austin_li',
    platform: Platform.OTHER, // Simulating Taobao/All
    category: Category.BEAUTY,
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400',
    followerCount: '5000万+',
    description: '口红一哥，直播带货界顶流。语速极快，试色专业，但也因为眉笔事件争议很大。',
    overallRating: 3.8,
    reviewCount: 12450,
    tags: ['试色专业', '价格打下来了', '有时太吵', '哪李贵了'],
    aiAnalysis: {
      summary: '带货能力毋庸置疑，专业度依然是行业标杆。但近期口碑两极分化严重，需要警惕“爹味”说教。适合追求极致性价比的受众，但情感连接正在减弱。',
      strengths: ['选品严格', '谈价能力强', '产品讲解透彻'],
      weaknesses: ['情绪管理不稳定', '助播团队抢戏', '有时缺乏同理心'],
      commercialValue: 98
    },
    reviews: [
      {
        id: 'r1',
        userId: 'u1',
        userName: '剁手党007',
        userAvatar: null,
        rating: 5,
        content: '跟着佳琦买从来没亏过，赠品真的多！',
        tags: ['划算'],
        date: '2023-10-25',
        likes: 120
      },
      {
        id: 'r2',
        userId: 'u2',
        userName: '路人甲',
        userAvatar: null,
        rating: 2,
        content: '现在的直播间太吵了，而且感觉没有以前真诚。',
        tags: ['太吵', '变了'],
        date: '2023-10-20',
        likes: 45
      }
    ]
  },
  {
    id: '2',
    name: '影视飓风',
    handle: 'TimPan',
    platform: Platform.BILIBILI,
    category: Category.TECH,
    avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400',
    followerCount: '800万',
    description: '无限进步！画质狂魔，国内顶尖的科技数码博主。',
    overallRating: 4.9,
    reviewCount: 3000,
    tags: ['画质狂魔', '特效牛逼', '恰饭也爱看'],
    aiAnalysis: {
      summary: '技术流天花板，将测评视频做成了电影大片。不仅有硬核干货，更有对科技的人文思考。商业推广融入极其自然，几乎没有短板的六边形战士。',
      strengths: ['制作水准极高', '干货满满', '态度真诚'],
      weaknesses: ['更新较慢', '设备门槛太高学不来'],
      commercialValue: 95
    },
    reviews: []
  }
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentView: 'home',
    selectedAccountId: null,
    searchQuery: '',
    selectedCategory: 'ALL',
    isAddingAccount: false,
    userProfile: {
      id: 'current_user',
      name: '冲浪达人',
      bio: '我来评价，我来见证。',
      avatar: null,
      title: 'Lv.1 萌新',
      reviewsGiven: 0,
      collectedAccounts: []
    },
    accounts: MOCK_ACCOUNTS
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.currentView, state.selectedAccountId]);

  // Computed: Get active account
  const activeAccount = state.selectedAccountId 
    ? state.accounts.find(a => a.id === state.selectedAccountId) 
    : null;

  // Actions
  const handleAddAccount = async (image: File, context: string) => {
    setIsLoading(true);
    try {
      const newListing = await analyzeAccountImage(image, context);
      
      const fullListing: AccountListing = {
        id: Date.now().toString(),
        name: newListing.name || "未命名账号",
        handle: newListing.handle || "unknown",
        platform: newListing.platform || Platform.OTHER,
        category: newListing.category || Category.OTHER,
        avatarUrl: URL.createObjectURL(image), // Use the uploaded image as temp avatar
        followerCount: newListing.followerCount || "未知",
        description: newListing.description || "",
        overallRating: newListing.overallRating || 0,
        reviewCount: 1, // Start with 1 (the AI review)
        tags: newListing.tags || [],
        aiAnalysis: newListing.aiAnalysis,
        reviews: newListing.aiAnalysis ? [{
          id: 'ai_init',
          userId: 'ai_bot',
          userName: '媒评AI鉴赏家',
          userAvatar: null,
          rating: newListing.overallRating || 3,
          content: newListing.aiAnalysis.summary,
          tags: ['AI测评', '首发诊断'],
          date: new Date().toLocaleDateString(),
          likes: 0,
          isAiGenerated: true
        }] : []
      };

      setState(prev => ({
        ...prev,
        accounts: [fullListing, ...prev.accounts],
        isAddingAccount: false,
        selectedAccountId: fullListing.id,
        currentView: 'detail' // Go straight to the new page
      }));
    } catch (e) {
      console.error(e);
      alert("AI分析失败，请重试 (请确保使用了有效的 API Key)");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitReview = (rating: number, content: string, tags: string[]) => {
    if (!state.selectedAccountId) return;

    const newReview: Review = {
      id: Date.now().toString(),
      userId: state.userProfile.id,
      userName: state.userProfile.name,
      userAvatar: state.userProfile.avatar,
      rating,
      content,
      tags,
      date: new Date().toLocaleDateString(),
      likes: 0
    };

    setState(prev => {
      const updatedAccounts = prev.accounts.map(acc => {
        if (acc.id === prev.selectedAccountId) {
          // Recalculate average (simplified)
          const newTotal = acc.overallRating * acc.reviewCount + rating;
          const newCount = acc.reviewCount + 1;
          return {
            ...acc,
            reviews: [newReview, ...acc.reviews],
            reviewCount: newCount,
            overallRating: Number((newTotal / newCount).toFixed(1))
          };
        }
        return acc;
      });
      
      return {
        ...prev,
        accounts: updatedAccounts,
        userProfile: {
           ...prev.userProfile,
           reviewsGiven: prev.userProfile.reviewsGiven + 1
        }
      };
    });
    setShowReviewModal(false);
  };

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setState(prev => ({
      ...prev,
      userProfile: { ...prev.userProfile, ...updates }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans text-gray-900">
      {/* Top Nav (Mobile/Desktop consistent) */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 h-16 flex items-center justify-between max-w-5xl mx-auto w-full shadow-sm">
         <div 
           className="flex items-center gap-2 font-black text-xl text-indigo-700 cursor-pointer hover:opacity-80 transition-opacity"
           onClick={() => setState(p => ({...p, currentView: 'home', selectedAccountId: null}))}
         >
           <Sparkles className="w-6 h-6 fill-indigo-600" />
           媒评<span className="text-gray-400 font-normal text-xs ml-1 border border-gray-200 px-1 rounded">Beta</span>
         </div>
         
         <div className="flex gap-4">
            <button 
              onClick={() => setState(p => ({...p, isAddingAccount: true}))}
              className="flex items-center gap-1 text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-2 rounded-full hover:bg-indigo-100 transition-colors active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">收录账号</span>
            </button>
         </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 pt-6">
        {state.currentView === 'home' && (
          <HomeDiscovery 
            accounts={state.accounts}
            onSelectAccount={(id) => setState(p => ({...p, selectedAccountId: id, currentView: 'detail'}))}
            selectedCategory={state.selectedCategory}
            setSelectedCategory={(c) => setState(p => ({...p, selectedCategory: c}))}
            searchQuery={state.searchQuery}
            setSearchQuery={(q) => setState(p => ({...p, searchQuery: q}))}
          />
        )}

        {state.currentView === 'detail' && activeAccount && (
          <AccountDetail 
            account={activeAccount} 
            onBack={() => setState(p => ({...p, currentView: 'home', selectedAccountId: null}))}
            onAddReview={() => setShowReviewModal(true)}
          />
        )}

        {state.currentView === 'profile' && (
          <UserProfileComponent 
            profile={state.userProfile} 
            onUpdateProfile={handleUpdateProfile} 
          />
        )}
      </main>

      {/* Bottom Tab Bar (Mobile App style) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3 px-6 z-40 md:hidden safe-area-bottom">
         <div className="flex justify-around items-center">
            <button 
              onClick={() => setState(p => ({...p, currentView: 'home', selectedAccountId: null}))}
              className={`flex flex-col items-center gap-1 transition-colors ${state.currentView === 'home' ? 'text-indigo-600' : 'text-gray-400'}`}
            >
               <Home className="w-6 h-6" />
               <span className="text-[10px] font-medium">首页</span>
            </button>
            <button 
               onClick={() => setState(p => ({...p, isAddingAccount: true}))}
               className="bg-gradient-to-tr from-indigo-600 to-purple-600 text-white p-3 rounded-full -mt-8 shadow-lg shadow-indigo-200 border-4 border-gray-50 active:scale-95 transition-transform"
            >
               <PlusCircle className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setState(p => ({...p, currentView: 'profile', selectedAccountId: null}))}
              className={`flex flex-col items-center gap-1 transition-colors ${state.currentView === 'profile' ? 'text-indigo-600' : 'text-gray-400'}`}
            >
               <UserCircle className="w-6 h-6" />
               <span className="text-[10px] font-medium">我的</span>
            </button>
         </div>
      </div>
      
      {/* Desktop Profile Link (Hidden on mobile) */}
      <div className="hidden md:block fixed bottom-8 right-8 z-40">
         <button 
            onClick={() => setState(p => ({...p, currentView: 'profile', selectedAccountId: null}))}
            className="bg-white p-4 rounded-full shadow-xl border border-gray-100 hover:scale-110 transition-transform text-gray-600 hover:text-indigo-600"
            title="个人中心"
         >
            <UserCircle className="w-6 h-6" />
         </button>
      </div>

      {/* Modals */}
      {state.isAddingAccount && (
        <AddAccountModal 
          onClose={() => setState(p => ({...p, isAddingAccount: false}))}
          onAnalyze={handleAddAccount}
          isLoading={isLoading}
        />
      )}

      {showReviewModal && activeAccount && (
        <ReviewModal 
          accountName={activeAccount.name}
          onClose={() => setShowReviewModal(false)}
          onSubmit={handleSubmitReview}
        />
      )}

    </div>
  );
};

export default App;