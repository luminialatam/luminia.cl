
import React, { useState, useRef, useEffect } from 'react';

interface FullShowreelProps {
  isVisible: boolean;
  onClose: () => void;
}

const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="110" height="135" fill="none" viewBox="0 0 110 135" className="w-12 h-12">
    <path fill="#fff" fillRule="evenodd" d="M21 35.12c0-5.566 6.121-8.964 10.871-6.058l53.727 32.875c4.535 2.778 4.535 9.348 0 12.125l-53.727 32.875c-4.75 2.906-10.871-.492-10.871-6.058z" clipRule="evenodd"></path>
  </svg>
);

const PauseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="11" fill="none" viewBox="0 0 9 11" className="w-6 h-6">
    <path stroke="#fff" strokeWidth="3" d="M2 0v11M7 0v11"></path>
  </svg>
);

const FullShowreel: React.FC<FullShowreelProps> = ({ isVisible, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isVisible) {
      videoRef.current?.play();
      setIsPlaying(true);
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
    }
  }, [isVisible]);
  
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const { currentTime, duration } = videoRef.current;
      if (duration > 0) {
        setProgress((currentTime / duration) * 100);
      }
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-[100] flex items-center justify-center">
      <button onClick={onClose} className="absolute top-8 right-8 text-white z-20">
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21">
          <path stroke="#fff" d="m1 19.981 18.981-18.98M1 1l18.981 18.981"></path>
        </svg>
      </button>

      <div className="relative w-full max-w-6xl aspect-video">
        <video
          ref={videoRef}
          src="https://luminia.cl/content/reel-works-services.mp4"
          onTimeUpdate={handleTimeUpdate}
          onClick={togglePlay}
          className="w-full h-full"
          autoPlay
          playsInline
        />
        <div className="absolute bottom-4 left-4 right-4 text-white flex items-center gap-4">
            <button onClick={togglePlay}>
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <div className="w-full h-1 bg-gray-600 rounded-full">
                <div className="h-full bg-white rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FullShowreel;