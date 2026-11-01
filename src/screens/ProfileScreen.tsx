import React, { useState } from 'react';
import { 
  User, 
  Award, 
  GraduationCap, 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  LogOut, 
  Check, 
  Edit3, 
  Smartphone,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BVSC_COLLEGES_INDIA } from '../data/coursesData';
import { BVScYear } from '../types';

interface ProfileScreenProps {
  onOpenAuth: () => void;
  onOpenProjectCode: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onOpenAuth, onOpenProjectCode }) => {
  const { currentUser, userProfile, signOutUser, updateStudentProfile, unlockPremiumStatus, loginAsDemoStudent } = useAuth();

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [collegeInput, setCollegeInput] = useState<string>(userProfile?.college || BVSC_COLLEGES_INDIA[0]);
  const [yearInput, setYearInput] = useState<BVScYear>(userProfile?.yearOfStudy || '3rd Year');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateStudentProfile({
      college: collegeInput,
      yearOfStudy: yearInput
    });
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="flex-1 w-full pb-8 bg-slate-50/60 overflow-y-auto">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-3 border-b border-slate-200/80 sticky top-0 z-10 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">Student Profile</h2>
        <p className="text-xs text-slate-500">BVSc & AH Academic Identity • Firebase Cloud Account</p>
      </div>

      <div className="p-4 space-y-4">
        {/* Student Virtual ID Card */}
        <div className="bg-gradient-to-tr from-blue-800 via-blue-700 to-indigo-900 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center font-bold text-xs text-white">
                VN
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-blue-200">
                VetNotes Student Card
              </span>
            </div>
            {userProfile?.isPremium ? (
              <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                <Sparkles className="w-3 h-3 fill-current" />
                <span>PREMIUM PASS</span>
              </span>
            ) : (
              <span className="bg-white/20 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                STANDARD
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-2xl font-bold text-white shadow-inner">
              {userProfile?.fullName ? userProfile.fullName[0].toUpperCase() : 'V'}
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-white truncate">
                {userProfile?.fullName || 'Akash Kumar'}
              </h3>
              <p className="text-xs text-blue-200 truncate">
                {userProfile?.email || 'akashkrji44@gmail.com'}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] font-semibold bg-blue-900/60 px-2 py-0.5 rounded border border-blue-400/30">
                  {userProfile?.yearOfStudy || '3rd Year BVSc'}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-blue-200">
            <div className="min-w-0 pr-2">
              <span className="text-[10px] text-blue-300 block uppercase font-medium">Veterinary College</span>
              <span className="font-semibold text-white truncate block text-[11px]">
                {userProfile?.college || 'TANUVAS Chennai'}
              </span>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-2.5 py-1 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1 shrink-0"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>
        </div>

        {/* Save confirmation toast */}
        {saveSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-2xl text-xs flex items-center gap-2 animate-fadeIn">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Profile successfully updated in Cloud Firestore!</span>
          </div>
        )}

        {/* Profile Editor Form */}
        {isEditing && (
          <form onSubmit={handleSaveProfile} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 animate-fadeIn">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Update Academic Details
            </h4>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Veterinary College in India
              </label>
              <select
                value={collegeInput}
                onChange={(e) => setCollegeInput(e.target.value)}
                className="w-full p-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
              >
                {BVSC_COLLEGES_INDIA.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Professional Year of Study
              </label>
              <select
                value={yearInput}
                onChange={(e) => setYearInput(e.target.value as BVScYear)}
                className="w-full p-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
              >
                <option value="1st Year">1st Year (Anatomy, Physiology, LPM)</option>
                <option value="2nd Year">2nd Year (Pathology, Microbiology, Pharmacology)</option>
                <option value="3rd Year">3rd Year (Parasitology, Public Health, Animal Breeding)</option>
                <option value="4th Year">4th Year (Surgery, Obstetrics, Medicine-I)</option>
                <option value="5th & Internship">5th Year & Internship (Clinical Medicine, TVCC)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
              >
                Save to Firestore
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-medium transition"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Premium Upgrade Card */}
        {!userProfile?.isPremium ? (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                VetNotes Pro Access
              </span>
              <span className="text-xs font-extrabold text-amber-900">₹599 / Lifetime</span>
            </div>
            <h4 className="text-xs font-bold text-slate-900">
              Unlock All Surgery, Theriogenology & Clinical Medicine Courses
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Includes unlimited downloadable PDF clinical charts, ICAR-JRF mock tests, and completion certificates.
            </p>
            <button
              onClick={unlockPremiumStatus}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
            >
              Simulate Instant Pro Upgrade
            </button>
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-emerald-950">Active Pro Membership</h4>
              <p className="text-[11px] text-emerald-800">
                You have full access to all video courses, PDF downloads, and MCQ question banks.
              </p>
            </div>
          </div>
        )}

        {/* Quick Testing Actions */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Evaluator Quick Actions
          </h4>

          <div className="space-y-2">
            <button
              onClick={() => loginAsDemoStudent('Dr. Akash Kumar', 'IVRI Bareilly')}
              className="w-full p-2.5 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-900 text-xs font-semibold flex items-center justify-between transition"
            >
              <span>1-Click Switch: Akash Kumar (IVRI Scholar)</span>
              <span className="text-[10px] text-blue-600 font-bold">Switch</span>
            </button>

            <button
              onClick={onOpenProjectCode}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold flex items-center justify-between transition"
            >
              <span className="flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-blue-600" />
                <span>View Native Android Kotlin / Jetpack Compose Code</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Sign Out / In Button */}
        {currentUser ? (
          <button
            onClick={signOutUser}
            className="w-full py-3 bg-white hover:bg-rose-50 text-rose-600 font-bold text-xs rounded-2xl border border-rose-200 shadow-xs transition flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of VetNotes</span>
          </button>
        ) : (
          <button
            onClick={onOpenAuth}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl shadow-md transition flex items-center justify-center gap-1.5"
          >
            <User className="w-4 h-4" />
            <span>Sign In / Create Account with Firebase</span>
          </button>
        )}

        {/* Accreditation Attribution */}
        <div className="text-[11px] text-slate-400 text-center pt-2">
          VetNotes India • Minimum Standards of Veterinary Education (MSVE 2016)
        </div>
      </div>
    </div>
  );
};
