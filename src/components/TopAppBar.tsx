import React from 'react';
import { Search, Bell, Sparkles, User, Database, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface TopAppBarProps {
  title?: string;
  subtitle?: string;
  onSearchClick?: () => void;
  onProfileClick?: () => void;
  onOpenProjectCode?: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'VetNotes',
  subtitle = 'BVSc India',
  onSearchClick,
  onProfileClick,
  onOpenProjectCode
}) => {
  const { currentUser, userProfile } = useAuth();

  return (
    <div className="w-full bg-white border-b border-slate-100 px-4 py-2.5 flex items-center justify-between shrink-0 sticky top-0 z-20 shadow-xs">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 font-bold text-lg">
          <span className="tracking-tighter">V<span className="text-blue-200">N</span></span>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-base font-bold text-slate-900 tracking-tight leading-none">{title}</h1>
            <span className="bg-blue-50 text-blue-700 text-[10px] font-semibold px-1.5 py-0.5 rounded border border-blue-200/60 leading-none">
              BVSc
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
            <span>{subtitle}</span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-0.5 text-emerald-600 font-medium text-[10px]">
              <Database className="w-2.5 h-2.5" />
              <span>Firestore</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {onSearchClick && (
          <button
            onClick={onSearchClick}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            title="Search courses & subjects"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        {currentUser && userProfile ? (
          <button
            onClick={onProfileClick}
            className="flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200/80 transition"
            title="Student Profile"
          >
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
              {userProfile.fullName ? userProfile.fullName[0].toUpperCase() : 'S'}
            </div>
            <span className="text-xs font-semibold text-blue-900 max-w-[80px] truncate">
              {userProfile.fullName.split(' ')[0]}
            </span>
            {userProfile.isPremium && (
              <span className="text-[10px] text-amber-600 font-extrabold">PRO</span>
            )}
          </button>
        ) : (
          <button
            onClick={onProfileClick}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-sm"
          >
            Sign In
          </button>
        )}
      </div>
    </div>
  );
};
