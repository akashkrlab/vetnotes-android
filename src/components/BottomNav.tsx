import React from 'react';
import { Home, BookOpen, GraduationCap, FileCheck2, User } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { useAuth } from '../context/AuthContext';

export type NavTab = 'home' | 'courses' | 'learning' | 'quizzes' | 'profile';

interface BottomNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  const { recentlyWatched } = useLearning();
  const { userProfile } = useAuth();

  const tabs: { id: NavTab; label: string; icon: React.FC<{ className?: string }>; badge?: number | boolean }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { 
      id: 'learning', 
      label: 'My Learning', 
      icon: GraduationCap, 
      badge: recentlyWatched.length > 0 ? recentlyWatched.length : undefined 
    },
    { id: 'quizzes', label: 'Quizzes', icon: FileCheck2 },
    { id: 'profile', label: 'Profile', icon: User, badge: userProfile?.isPremium }
  ];

  return (
    <nav className="w-full bg-white border-t border-slate-200/80 px-2 py-1.5 flex items-center justify-around shrink-0 z-30 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className="flex-1 py-1 flex flex-col items-center justify-center relative group transition-all"
          >
            {/* Active Pill Indicator (Material 3 style) */}
            <div
              className={`px-4 py-1 rounded-full flex items-center justify-center transition-all duration-200 relative ${
                isActive
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-slate-500 group-hover:text-slate-800 group-hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'}`} />
              
              {tab.badge && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  {typeof tab.badge === 'number' ? tab.badge : '★'}
                </span>
              )}
            </div>

            <span
              className={`text-[11px] mt-0.5 font-medium transition-colors ${
                isActive ? 'text-blue-700 font-semibold' : 'text-slate-500'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
