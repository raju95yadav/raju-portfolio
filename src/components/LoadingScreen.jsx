import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LOADING_STEPS = [
  'Initializing editorial workspace...',
  'Loading TalkSphere & Glam-Beauty records...',
  'Syncing NIT Jamshedpur credentials...',
  'Ready.',
];

const LoadingScreen = ({ onSkip }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return Math.min(prev + 5, 100);
      });
    }, 32);

    return () => clearInterval(progressInterval);
  }, []);

  const textIndex = Math.min(
    Math.floor((progress / 100) * LOADING_STEPS.length),
    LOADING_STEPS.length - 1
  );

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F3EE] text-[#111111] select-none"
    >
      <div className="w-full max-w-md px-8 space-y-6">
        <div className="flex items-baseline justify-between border-b border-[#D4D2CA] pb-3">
          <span className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-[#111111]">
            RAJU KUMAR
          </span>
          <span className="font-mono text-sm font-bold text-[#111111] tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>

        <div className="w-full h-[2px] bg-[#D4D2CA] overflow-hidden">
          <motion.div
            className="h-full bg-[#111111]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.08 }}
          />
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-[#5A5852]">
          <span>{LOADING_STEPS[textIndex]}</span>
          {onSkip && (
            <button
              onClick={onSkip}
              className="underline underline-offset-4 hover:text-[#111111] transition-colors cursor-pointer"
            >
              Skip →
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
