import React, { useState } from 'react';
import { UserProfile as UserProfileType } from '../types';
import { User, Award, BookOpen, Edit2, Save, Upload } from 'lucide-react';

interface UserProfileProps {
  profile: UserProfileType;
  onUpdateProfile: (updates: Partial<UserProfileType>) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ profile, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editBio, setEditBio] = useState(profile.bio);

  const handleSave = () => {
    onUpdateProfile({ name: editName, bio: editBio });
    setIsEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      onUpdateProfile({ avatar: url });
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-8 group">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-pink-500 to-indigo-500 relative">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors"
          >
            {isEditing ? <Save className="w-5 h-5" onClick={handleSave} /> : <Edit2 className="w-5 h-5" />}
          </button>
        </div>
        
        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6 flex flex-col items-center md:items-start">
             <div className="relative w-24 h-24 rounded-full border-4 border-white bg-gray-200 shadow-md">
               {profile.avatar ? (
                 <img src={profile.avatar} className="w-full h-full object-cover rounded-full" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-gray-400 rounded-full"><User className="w-10 h-10" /></div>
               )}
               
               {isEditing && (
                 <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full cursor-pointer opacity-0 hover:opacity-100 transition-opacity">
                   <Upload className="w-6 h-6 text-white" />
                   <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                 </label>
               )}
             </div>

             <div className="mt-4 text-center md:text-left w-full">
               {isEditing ? (
                 <div className="space-y-2 mt-2">
                   <input 
                     value={editName}
                     onChange={(e) => setEditName(e.target.value)}
                     className="block w-full text-2xl font-bold text-gray-900 border-b border-gray-300 focus:border-indigo-500 outline-none pb-1"
                   />
                   <input 
                     value={editBio}
                     onChange={(e) => setEditBio(e.target.value)}
                     className="block w-full text-gray-500 text-sm border-b border-gray-300 focus:border-indigo-500 outline-none pb-1"
                   />
                 </div>
               ) : (
                 <>
                   <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
                   <p className="text-gray-500 text-sm">{profile.bio}</p>
                 </>
               )}
             </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
             <div className="text-center">
               <div className="font-black text-xl text-gray-900">{profile.reviewsGiven}</div>
               <div className="text-xs text-gray-400 uppercase font-bold">贡献点评</div>
             </div>
             <div className="text-center border-l border-gray-100">
               <div className="font-black text-xl text-gray-900">{profile.collectedAccounts.length}</div>
               <div className="text-xs text-gray-400 uppercase font-bold">收藏账号</div>
             </div>
             <div className="text-center border-l border-gray-100">
               <div className="font-black text-xl text-gray-900">{profile.title}</div>
               <div className="text-xs text-gray-400 uppercase font-bold">当前等级</div>
             </div>
          </div>
        </div>
      </div>

      {/* Tabs / Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-64 flex flex-col items-center justify-center text-gray-400">
           <Award className="w-10 h-10 mb-2 opacity-50" />
           <p className="font-medium">我的勋章墙 (开发中)</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-64 flex flex-col items-center justify-center text-gray-400">
           <BookOpen className="w-10 h-10 mb-2 opacity-50" />
           <p className="font-medium">我的点评记录</p>
           <p className="text-xs mt-2">快去发布第一条评价吧！</p>
        </div>
      </div>
    </div>
  );
};