import { ArrowUp, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      url: 'https://github.com/raju95yadav',
      label: 'GitHub',
    },
    {
      icon: (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      url: 'https://www.linkedin.com/in/raju-kumar-774497334',
      label: 'LinkedIn',
    },
    {
      icon: <Mail size={16} />,
      url: 'mailto:pansariraju489@gmail.com',
      label: 'Email',
    },
  ];

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/60 backdrop-blur-md py-10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5">
            <a
              href="#home"
              onClick={handleScrollToTop}
              className="text-lg font-extrabold tracking-wider text-gradient-animated font-sans"
            >
              RAJU.DEV
            </a>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              © {currentYear} Raju Kumar • Full-Stack MERN &amp; Frontend Engineer
            </p>
          </div>

          <div className="flex items-center space-x-2 px-4 py-2 bg-slate-100/90 dark:bg-slate-900/90 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 text-xs text-slate-600 dark:text-slate-400 shadow-sm">
            <span>React 19 + Tailwind v4 + Framer Motion</span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>Deployed on Vercel</span>
          </div>

          <div className="flex items-center space-x-2.5">
            {socialLinks.map((link, idx) => (
              <motion.a
                key={idx}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}

            <motion.button
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleScrollToTop}
              className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-600/20 cursor-pointer"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
