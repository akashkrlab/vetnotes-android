import React, { useRef, useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Maximize, 
  Minimize, 
  Volume2, 
  VolumeX, 
  Settings, 
  Clock, 
  CheckCircle,
  PlayCircle
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';

interface VideoPlayerProps {
  courseId: string;
  lessonId: string;
  lessonTitle: string;
  videoUrl: string;
  thumbnail: string;
  onEnded?: () => void;
}

const SPEED_OPTIONS = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  courseId,
  lessonId,
  lessonTitle,
  videoUrl,
  thumbnail,
  onEnded
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { savePlaybackPosition, getLastPlaybackPosition, markLessonComplete, isLessonCompleted } = useLearning();

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [showSpeedMenu, setShowSpeedMenu] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(false);
  const [savedResumePosition, setSavedResumePosition] = useState<number>(0);

  const completed = isLessonCompleted(courseId, lessonId);

  // Format seconds to mm:ss
  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds <= 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Check for saved playback position on mount / lesson change
  useEffect(() => {
    const lastPos = getLastPlaybackPosition(courseId, lessonId);
    if (lastPos && lastPos > 15) {
      setSavedResumePosition(lastPos);
      setShowResumeBanner(true);
    } else {
      setShowResumeBanner(false);
      setSavedResumePosition(0);
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, [courseId, lessonId, getLastPlaybackPosition]);

  // Periodic position saver every 4 seconds
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      if (videoRef.current && videoRef.current.currentTime > 0) {
        savePlaybackPosition(
          courseId, 
          lessonId, 
          videoRef.current.currentTime, 
          videoRef.current.duration || duration
        );
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, courseId, lessonId, duration, savePlaybackPosition]);

  // Handle Fullscreen state change
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setShowResumeBanner(false);
      }).catch(err => {
        console.warn('Playback error:', err);
      });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
      if (videoRef.current.currentTime > 0) {
        savePlaybackPosition(courseId, lessonId, videoRef.current.currentTime, videoRef.current.duration);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
  };

  const handleRewind10 = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
  };

  const handleForward10 = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.min(videoRef.current.duration || 9999, videoRef.current.currentTime + 10);
  };

  const handleSpeedSelect = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSpeedMenu(false);
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
      } catch (err) {
        console.warn('Fullscreen error:', err);
      }
    } else {
      await document.exitFullscreen();
    }
  };

  const handleResumeClick = () => {
    if (videoRef.current && savedResumePosition > 0) {
      videoRef.current.currentTime = savedResumePosition;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setShowResumeBanner(false);
      });
    }
  };

  const handleStartOverClick = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setShowResumeBanner(false);
      });
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full bg-slate-950 rounded-2xl overflow-hidden aspect-video shadow-xl group select-none flex flex-col justify-end"
      onMouseEnter={() => setControlsVisible(true)}
      onMouseLeave={() => isPlaying && setControlsVisible(false)}
    >
      {/* HTML5 Native Video Tag */}
      <video
        ref={videoRef}
        src={videoUrl}
        poster={thumbnail}
        playsInline
        className="w-full h-full object-cover cursor-pointer"
        onClick={togglePlay}
        onTimeUpdate={() => {
          if (videoRef.current) {
            setCurrentTime(videoRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (videoRef.current) {
            setDuration(videoRef.current.duration);
            videoRef.current.playbackRate = playbackSpeed;
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          markLessonComplete(courseId, lessonId);
          if (onEnded) onEnded();
        }}
      />

      {/* Resume Playback Prompt Overlay */}
      {showResumeBanner && !isPlaying && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-4 z-20 text-center animate-fadeIn">
          <div className="w-12 h-12 rounded-full bg-blue-600/30 border border-blue-500/50 flex items-center justify-center mb-3">
            <Clock className="w-6 h-6 text-blue-400" />
          </div>
          <h4 className="text-white font-semibold text-sm mb-1">Resume Playback?</h4>
          <p className="text-slate-300 text-xs mb-4 max-w-xs">
            You were watching at <span className="text-blue-400 font-bold">{formatTime(savedResumePosition)}</span>.
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResumeClick}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shadow"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Resume at {formatTime(savedResumePosition)}</span>
            </button>
            <button
              onClick={handleStartOverClick}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition"
            >
              Start Over
            </button>
          </div>
        </div>
      )}

      {/* Center Big Play Button (when paused) */}
      {!isPlaying && !showResumeBanner && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-blue-600/90 hover:bg-blue-600 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 z-10"
          title="Play Lesson"
        >
          <Play className="w-7 h-7 fill-white translate-x-0.5" />
        </button>
      )}

      {/* Top Overlay Badge */}
      <div className={`absolute top-3 left-3 right-3 flex items-center justify-between text-xs text-white z-10 transition-opacity duration-300 ${controlsVisible || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <span className="bg-black/60 backdrop-blur px-2.5 py-1 rounded-md text-[11px] font-medium truncate max-w-[240px]">
          {lessonTitle}
        </span>
        <div className="flex items-center gap-1.5">
          {completed && (
            <span className="bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Completed
            </span>
          )}
          <span className="bg-blue-600/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
            1080p
          </span>
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div 
        className={`w-full bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-3 pt-6 z-10 transition-opacity duration-300 ${
          controlsVisible || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Seek Bar */}
        <div className="flex items-center gap-2 mb-2">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:h-2 transition-all"
          />
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-1.5 hover:text-blue-400 transition"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
            </button>

            <button
              onClick={handleRewind10}
              className="p-1.5 hover:text-blue-400 transition"
              title="Rewind 10s"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={handleForward10}
              className="p-1.5 hover:text-blue-400 transition"
              title="Forward 10s"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.muted = !isMuted;
                  setIsMuted(!isMuted);
                }
              }}
              className="p-1.5 hover:text-blue-400 transition"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <span className="text-[11px] text-slate-300 font-mono ml-1">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 relative">
            {/* Playback Speed Menu */}
            <div className="relative">
              <button
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                className="px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-white text-[11px] font-semibold flex items-center gap-1 border border-slate-700"
                title="Playback Speed"
              >
                <span>{playbackSpeed}x</span>
              </button>

              {showSpeedMenu && (
                <div className="absolute bottom-8 right-0 bg-slate-900 border border-slate-700 rounded-lg p-1.5 shadow-2xl flex flex-col gap-0.5 z-30 min-w-[70px]">
                  <div className="text-[10px] text-slate-400 px-2 py-0.5 font-bold uppercase">Speed</div>
                  {SPEED_OPTIONS.map((speed) => (
                    <button
                      key={speed}
                      onClick={() => handleSpeedSelect(speed)}
                      className={`px-2 py-1 text-left text-xs rounded transition ${
                        playbackSpeed === speed
                          ? 'bg-blue-600 text-white font-bold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Fullscreen Button */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 hover:text-blue-400 transition"
              title="Fullscreen"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
