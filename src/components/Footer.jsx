import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0A0A0A] text-[#F4F3EE] border-t border-[#262626] pt-14 sm:pt-20 pb-8 relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Giant Edge-to-Edge Display Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-left"
        >
          <h2 className="font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-[#F4F3EE] text-[12vw] sm:text-[10.8vw] xl:text-[8.8rem] whitespace-nowrap select-none">
            RAJU.KUMAR®
          </h2>
          <p className="mt-5 sm:mt-6 font-mono text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#8A8882] max-w-3xl">
            ENGINEERING SCALABLE WEB, REAL-TIME &amp; CRYPTOGRAPHIC INTERFACES.
          </p>
        </motion.div>

        {/* Bottom Hairline-Separated Navigation Bar */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-[#262626] flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[#F4F3EE]">
            <a
              href="mailto:pansariraju489@gmail.com"
              className="hover:text-[#8A8882] transition-colors"
            >
              EMAIL
            </a>
            <span className="text-[#333333]" aria-hidden="true">
              •
            </span>
            <a
              href="tel:+919576207053"
              className="hover:text-[#8A8882] transition-colors"
            >
              PHONE
            </a>
            <span className="text-[#333333]" aria-hidden="true">
              •
            </span>
            <a
              href="/raju_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#8A8882] transition-colors"
            >
              <span>RESUME</span>
              <ArrowUpRight size={12} />
            </a>
            <span className="text-[#333333]" aria-hidden="true">
              •
            </span>
            <a
              href="https://github.com/raju95yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8A8882] transition-colors"
            >
              GITHUB
            </a>
            <span className="text-[#333333]" aria-hidden="true">
              •
            </span>
            <a
              href="https://www.linkedin.com/in/raju-kumar95"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8A8882] transition-colors"
            >
              LINKEDIN
            </a>
            <span className="text-[#333333]" aria-hidden="true">
              •
            </span>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1 text-[#F4F3EE] hover:text-[#8A8882] transition-colors cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={12} />
            </button>
          </div>

          <div className="text-[#8A8882] font-normal text-left lg:text-right">
            © {currentYear} RAJU KUMAR • B.TECH CSE (GGV BILASPUR)
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
