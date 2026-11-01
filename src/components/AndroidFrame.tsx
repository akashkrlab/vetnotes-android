import React, { useState } from 'react';
import { Smartphone, Monitor, Wifi, BatteryCharging, Signal } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
  onOpenProjectCode?: () => void;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children, onOpenProjectCode }) => {
  const [isDeviceFrame, setIsDeviceFrame] = useState<boolean>(true);
  const currentTime = '10:45';

  return (
    <div className="min-h-screen bg-slate-900 text-slate-900 flex flex-col items-center justify-start p-0 sm:p-4 md:p-6 font-sans">
      {/* Top Controller Bar */}
      <header className="w-full max-w-5xl flex items-center justify-between py-2 px-4 mb-2 bg-slate-800/90 backdrop-blur rounded-xl text-white text-xs border border-slate-700/60 shadow-lg z-50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-semibold text-sm tracking-wide text-blue-300">VetNotes</span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 text-[11px] border border-blue-700/50">
            BVSc & AH • Jetpack Compose Edition
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onOpenProjectCode && (
            <button
              onClick={onOpenProjectCode}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 transition shadow"
              title="Inspect Native Android Kotlin / Jetpack Compose Source Code"
            >
              <span className="font-mono text-[11px] font-bold">kt</span>
              <span className="hidden md:inline">Android Source Code</span>
              <span className="md:hidden">Kotlin Code</span>
            </button>
          )}

          <div className="flex items-center bg-slate-700/80 p-0.5 rounded-lg border border-slate-600">
            <button
              onClick={() => setIsDeviceFrame(true)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition ${
                isDeviceFrame
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Pixel 8 Frame</span>
            </button>
            <button
              onClick={() => setIsDeviceFrame(false)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition ${
                !isDeviceFrame
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full View</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      {isDeviceFrame ? (
        <div className="relative w-full max-w-[430px] h-[900px] max-h-[calc(100vh-65px)] bg-black rounded-[48px] p-3 shadow-2xl ring-1 ring-slate-800 flex flex-col items-center">
          {/* Phone Speaker & Camera punch hole */}
          <div className="absolute top-5 z-40 flex items-center justify-center pointer-events-none">
            <div className="w-4 h-4 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-950"></div>
            </div>
          </div>

          {/* Android Screen Bezel */}
          <div className="w-full h-full bg-white rounded-[38px] overflow-hidden flex flex-col relative shadow-inner">
            {/* Android Status Bar */}
            <div className="w-full h-8 bg-white/95 backdrop-blur px-6 pt-1 flex items-center justify-between text-xs text-slate-800 font-medium select-none z-30 shrink-0 border-b border-slate-100">
              <span className="text-[12px] font-semibold text-slate-900">{currentTime}</span>
              <div className="flex items-center gap-2 text-slate-700">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <div className="flex items-center gap-0.5">
                  <span className="text-[11px] font-semibold">92%</span>
                  <BatteryCharging className="w-3.5 h-3.5 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Inner Content Area */}
            <div className="flex-1 w-full overflow-y-auto overflow-x-hidden relative flex flex-col bg-slate-50/50">
              {children}
            </div>

            {/* Android Gesture Bar */}
            <div className="w-full h-4 bg-white flex items-center justify-center shrink-0 z-30">
              <div className="w-32 h-1 bg-slate-300 rounded-full"></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-4xl min-h-[850px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-200">
          <div className="flex-1 w-full flex flex-col">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};
