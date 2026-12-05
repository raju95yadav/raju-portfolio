import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AngledMarquee from './components/AngledMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { ScrollProgressBar } from './components/MotionPrimitives';

const HERO_BACK_TICKER_ITEMS = [
  'B.TECH CSE GGV BILASPUR',
  'NIT JAMSHEDPUR INTERN',
  'SYSTEM ARCHITECTURE',
  'FULL-STACK MERN',
  'DISTRIBUTED REAL-TIME',
];

const STACK_TICKER_ITEMS = [
  'REACT 19',
  'NODE.JS & EXPRESS 5',
  'MONGODB',
  'REDIS & BULLMQ',
  'WEBRTC & LIVEKIT SFU',
  'DOCUMENT RAG',
  'HYPERLEDGER FABRIC UI',
  'BLS12-381 WASM',
  'RAZORPAY HMAC',
];

const IMPACT_TICKER_ITEMS = [
  'NIT JAMSHEDPUR INTERN',
  '23/23 VITEST PASSING',
  '2,000 VU LOAD BENCHMARK',
  '3 FLAGSHIP SYSTEMS',
];

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark');
    localStorage.removeItem('theme');
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <LoadingScreen key="loader" onSkip={() => setIsLoading(false)} />
      ) : (
        <motion.div
          key="app-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="min-h-screen bg-[#F4F3EE] text-[#111111] relative overflow-x-clip"
        >
          <ScrollProgressBar />

          <Navbar />

          <main className="relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10">
              <Hero />
            </div>

            {/* Placement 1: Dual Opposing Crossed Tapes directly below Hero */}
            <AngledMarquee
              crossedBackItems={HERO_BACK_TICKER_ITEMS}
              items={STACK_TICKER_ITEMS}
              variant="black"
              direction="left"
              tiltClass="-rotate-1"
              speedSeconds={28}
              crossedBackSpeedSeconds={32}
              ariaLabel="Core engineering technologies"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-24 sm:space-y-32">
              <About />
              <Projects />
              <Experience />
            </div>

            {/* Placement 2: Crimson Red Tilted Tape directly before Achievements / Certificate section */}
            <AngledMarquee
              items={IMPACT_TICKER_ITEMS}
              variant="crimson"
              direction="left"
              speedSeconds={28}
              ariaLabel="Key internship and engineering milestones"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-24 sm:space-y-32">
              <Achievements />
            </div>

            {/* Full-Bleed Pure Black (#0A0A0A) Editorial Skills Index */}
            <Skills />

            {/* Full-Bleed Sky-Gradient Contact Band */}
            <Contact />
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
