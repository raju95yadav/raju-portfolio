import React, { useState, useEffect } from 'react';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('Initializing Portfolio...');

  const loadingSteps = [
    'Initializing Portfolio...',
    'Loading MERN modules...',
    'Fetching projects & live metrics...',
    'Calibrating responsive viewport...',
    'Welcome!'
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 3;
      });
    }, 28);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    const textIndex = Math.min(
      Math.floor((progress / 100) * loadingSteps.length),
      loadingSteps.length - 1
    );
    setCurrentText(loadingSteps[textIndex]);
  }, [progress]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070b14] text-white select-none">
      {/* Background ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12),rgba(6,182,212,0.06)_40%,transparent_70%)] pointer-events-none"></div>

      <div className="relative flex flex-col items-center max-w-sm w-full px-6 z-10">
        {/* Animated Outer Ring with subtle glow */}
        <div className="relative flex items-center justify-center w-24 h-24 mb-7">
          <div className="absolute inset-0 rounded-full border-2 border-slate-800/80"></div>
          <div 
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-indigo-500 animate-spin"
            style={{ animationDuration: '0.85s' }}
          ></div>
          <span className="text-lg font-bold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">
            {progress}%
          </span>
        </div>

        {/* Text Details */}
        <h2 className="text-2xl font-extrabold tracking-widest mb-1.5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-sky-300 to-cyan-300 font-sans">
          RAJU KUMAR
        </h2>
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs text-slate-400 font-mono tracking-wide text-center transition-all duration-200">
            {currentText}
          </p>
        </div>

        {/* Sleek Flat Progress Line */}
        <div className="w-full h-1 bg-slate-800/90 rounded-full mt-5 overflow-hidden p-[1px]">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-400 rounded-full transition-all duration-100 ease-out shadow-[0_0_12px_rgba(6,182,212,0.5)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;

