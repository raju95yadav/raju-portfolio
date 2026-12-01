import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onSkip }) => {
  const [progress, setProgress] = useState(0);

  const loadingSteps = [
    'Booting React 19 + Framer Motion...',
    'Mounting TalkSphere WebRTC & RAG modules...',
    'Syncing Glam-Beauty 3-Repo Storefront...',
    'Verifying NIT Jamshedpur Fabric BGW05 UI...',
    'Workspace Ready!',
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return Math.min(prev + 4, 100);
      });
    }, 32);

    return () => clearInterval(progressInterval);
  }, []);

  const textIndex = Math.min(
    Math.floor((progress / 100) * loadingSteps.length),
    loadingSteps.length - 1
  );

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070b14] text-white select-none overflow-hidden"
    >
      {/* Animated grid + ambient glow */}
      <div className="absolute inset-0 bg-cyber-grid opacity-50 pointer-events-none" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),rgba(6,182,212,0.12)_50%,transparent_75%)] blur-2xl pointer-events-none"
      />

      <div className="relative flex flex-col items-center max-w-sm w-full px-6 z-10">
        {/* Dual Counter-Rotating Orbital Ring */}
        <div className="relative flex items-center justify-center w-28 h-28 mb-7">
          <div className="absolute inset-0 rounded-full border border-slate-800/80" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-indigo-500 shadow-[0_0_20px_rgba(6,182,212,0.35)]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2.5 rounded-full border border-transparent border-b-emerald-400/80 border-l-sky-400/80"
          />
          <span className="text-xl font-extrabold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300">
            {progress}%
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-extrabold tracking-[0.2em] mb-2 text-gradient-animated font-sans"
        >
          RAJU KUMAR
        </motion.h2>

        <div className="h-6 flex items-center justify-center">
          <p className="text-xs text-slate-400 font-mono tracking-wide text-center">
            {loadingSteps[textIndex]}
          </p>
        </div>

        {/* Sleek Progress Bar */}
        <div className="w-full h-1.5 bg-slate-900 rounded-full mt-5 overflow-hidden p-[1px] border border-slate-800">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.55)]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </div>

        {onSkip && (
          <button
            onClick={onSkip}
            className="mt-6 text-[11px] font-mono text-slate-500 hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Skip intro →
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
