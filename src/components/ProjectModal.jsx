import { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  Cpu,
  Code,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MODAL_TABS = [
  { id: 'overview', label: 'Overview & Impact', icon: <Layers size={15} /> },
  { id: 'features', label: 'Key Features', icon: <CheckCircle2 size={15} /> },
  { id: 'architecture', label: 'Architecture', icon: <Cpu size={15} /> },
  { id: 'techstack', label: 'Tech Matrix', icon: <Code size={15} /> },
];

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const handleClose = () => {
    setActiveTab('overview');
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveTab('overview');
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#111111]/60 backdrop-blur-[2px]"
            onClick={handleClose}
          />

          {/* Editorial Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-[#F4F3EE] w-full max-w-4xl border border-[#111111] shadow-[12px_12px_0px_0px_rgba(17,17,17,0.25)] z-10 max-h-[92vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#D4D2CA] bg-[#F7F6F2] sticky top-0 z-20 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span className="px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest bg-[#111111] text-[#F4F3EE]">
                    CASE STUDY {project.index}
                  </span>
                  <span className="font-mono text-xs text-[#5A5852]">
                    / {project.category}
                  </span>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 border border-[#D4D2CA] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] text-[#111111] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs text-[#5A5852] mt-0.5">{project.subtitle}</p>
                  )}
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 border border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <span>GitHub ↗</span>
                    </a>
                  )}
                  {project.secondaryLiveUrl && (
                    <a
                      href={project.secondaryLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 border border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink size={13} />
                      <span>{project.secondaryLiveLabel || 'Admin'}</span>
                    </a>
                  )}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 bg-[#111111] text-[#F4F3EE] border border-[#111111] hover:bg-[#2A2A2A] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="px-3 py-1.5 bg-[#111111] text-[#F4F3EE] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck size={13} />
                      <span>Internship @ NITJSR</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center space-x-1.5 border-t border-[#D4D2CA] pt-3 overflow-x-auto">
                {MODAL_TABS.map((t) => {
                  const active = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`px-3.5 py-2 border font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-[#F4F3EE] border-[#111111]'
                          : 'bg-[#FFFFFF] text-[#5A5852] border-[#D4D2CA] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {t.icon}
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#F4F3EE]">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div className="relative h-52 sm:h-64 border border-[#111111] overflow-hidden bg-[#141414]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                        {project.badges.map((b, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F4F3EE] bg-[#111111]/90 border border-[#5A5852]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#D4D2CA] bg-[#FFFFFF]">
                        {project.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-4 border-r border-b border-[#D4D2CA] text-left"
                          >
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A5852] mb-1">
                              {m.label}
                            </span>
                            <span className="text-sm sm:text-base font-extrabold text-[#111111]">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="p-5 bg-[#FFFFFF] border border-[#D4D2CA] space-y-2 text-left">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                          <AlertTriangle size={15} />
                          <span>The Core Problem</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
                          {project.caseStudy.problem}
                        </p>
                      </div>

                      <div className="p-5 bg-[#FFFFFF] border border-[#111111] space-y-2 text-left">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                          <CheckCircle2 size={15} />
                          <span>The Solution Delivered</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
                          {project.caseStudy.solution}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'features' && (
                  <motion.div
                    key="features"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 text-left"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-[#FFFFFF] border border-[#D4D2CA] hover:border-[#111111] flex items-start gap-3 transition-colors"
                        >
                          <div className="p-2 bg-[#111111] text-[#F4F3EE] flex-shrink-0 mt-0.5">
                            <Zap size={14} />
                          </div>
                          <div className="space-y-1">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A5852]">
                              MODULE #{String(idx + 1).padStart(2, '0')}
                            </span>
                            <p className="text-xs sm:text-sm text-[#111111] leading-relaxed">
                              {feature}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'architecture' && (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5 text-left"
                  >
                    <div className="p-5 bg-[#FFFFFF] border border-[#111111] space-y-2">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                        <Cpu size={15} />
                        <span>Technical System Architecture</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
                        {project.caseStudy.architecture}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="p-5 bg-[#FFFFFF] border border-[#D4D2CA] space-y-2">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                          <AlertTriangle size={15} />
                          <span>Technical Challenges</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
                          {project.caseStudy.challenges}
                        </p>
                      </div>

                      <div className="p-5 bg-[#FFFFFF] border border-[#D4D2CA] space-y-2">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                          <Lightbulb size={15} />
                          <span>Engineering Learnings</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
                          {project.caseStudy.learnings}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'techstack' && (
                  <motion.div
                    key="techstack"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 text-left"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.techDetails.map((tech, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-[#FFFFFF] border border-[#D4D2CA] flex items-start gap-3"
                        >
                          <div className="px-2 py-1 bg-[#111111] text-[#F4F3EE] font-mono text-[11px] font-bold">
                            {String(idx + 1).padStart(2, '0')}
                          </div>
                          <div>
                            <h5 className="font-bold text-[#111111] text-sm">{tech.name}</h5>
                            <p className="text-xs text-[#5A5852] mt-1 leading-relaxed">
                              {tech.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-[#D4D2CA] bg-[#F7F6F2]">
              <span className="font-mono text-xs text-[#5A5852] hidden sm:inline">
                PROJECT // <strong className="text-[#111111]">{project.title}</strong>
              </span>
              <div className="flex justify-end gap-2.5 w-full sm:w-auto">
                <button
                  onClick={handleClose}
                  className="px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider border border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                >
                  Close
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#111111] text-[#F4F3EE] border border-[#111111] hover:bg-[#2A2A2A] transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>Visit Live App</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
