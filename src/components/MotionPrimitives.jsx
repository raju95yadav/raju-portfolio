import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Top hairline scroll progress bar in crisp primary ink (#111111).
 */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-[#111111] pointer-events-none"
    />
  );
};

/**
 * Reusable scroll-triggered section reveal with crisp editorial motion.
 */
export const SectionReveal = ({
  children,
  className = '',
  delay = 0,
  y = 22,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Standardized editorial section heading with monospace tag and 1px ink divider.
 */
export const SectionHeader = ({ badge, icon, title, subtitle }) => {
  return (
    <SectionReveal className="text-center max-w-3xl mx-auto mb-14">
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#F7F6F2] border border-[#D4D2CA] mb-3">
          <span className="text-[#111111]">{icon}</span>
          <span className="font-mono text-[11px] font-semibold text-[#5A5852] uppercase tracking-widest">
            {badge}
          </span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111]">
        {title}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="w-16 h-[1px] bg-[#111111] mx-auto mt-4 origin-center"
      />
      {subtitle && (
        <p className="mt-4 text-[#5A5852] text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </SectionReveal>
  );
};

/**
 * Staggered grid/list animation wrappers.
 */
export const StaggerContainer = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.07,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = '' }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Clean editorial surface card with crisp border transition and subtle lift.
 */
export const SpotlightCard = ({ children, className = '' }) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={`relative transition-colors duration-200 ${className}`}
    >
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </motion.div>
  );
};

/**
 * Animated number counter triggered once visible in viewport.
 */
export const CountUpValue = ({ target, suffix = '', prefix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 850;
    const start = performance.now();

    let rafId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};
