import React, { useState } from 'react';
import { Search, ExternalLink, FileText, Sparkles, Video, Bot, CreditCard, BarChart3, ShieldCheck } from 'lucide-react';
import ProjectModal from './ProjectModal';
import talkSphereImg from '../assets/talk-sphere.png';
import glamBeautyImg from '../assets/glam-beauty.png';

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projectsData = [
    {
      id: 'talk-sphere',
      title: 'Talk-Sphere',
      category: 'Full Stack',
      filterCategories: ['Full Stack', 'Real-Time & AI'],
      badges: ['WebRTC Video & Voice', 'Google Gemini AI', 'Sub-50ms Sockets', 'WaveSurfer.js Audio'],
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'WebRTC', 'Google Gemini API', 'WaveSurfer.js', 'Tailwind CSS', 'Cloudinary'],
      image: talkSphereImg,
      description: 'A cutting-edge real-time communication platform integrating sub-50ms Socket.io messaging, peer-to-peer (P2P) WebRTC HD voice & video calling, Google Gemini API conversational AI assistant with streaming markdown, dynamic WaveSurfer.js canvas waveforms, and Cloudinary media sharing.',
      liveUrl: 'https://talk-sphere-pi.vercel.app',
      githubUrl: 'https://github.com/raju95yadav/talk-sphere',
      metrics: [
        { label: 'P2P Calling', value: 'WebRTC HD' },
        { label: 'AI Assistant', value: 'Gemini Streaming' },
        { label: 'Socket Latency', value: '< 50ms Real-Time' },
        { label: 'Audio Engine', value: 'WaveSurfer.js' }
      ],
      features: [
        'Peer-to-peer (P2P) high-definition voice and video calling engineered via WebRTC protocol mesh',
        'Embedded Google Gemini API conversational assistant featuring streaming markdown generation and multi-session context retention',
        'Real-time multi-user messaging channels with live presence and typing indicators via Socket.io',
        'Dynamic canvas-based waveform rendering for recorded voice notes and interactive audio playback utilizing WaveSurfer.js',
        'Secure Cloudinary media & document upload pipeline with instant URL distribution',
        'JWT authentication with HTTP-only cookie tokens and protected Express route middleware'
      ],
      techDetails: [
        { name: 'WebRTC Protocol', role: 'Peer-to-peer audio and video calling with adaptive bandwidth negotiation' },
        { name: 'Google Gemini API', role: 'Streaming conversational assistant copilot with context memory' },
        { name: 'WaveSurfer.js', role: 'Dynamic canvas waveform rendering of audio notes and voice clips' },
        { name: 'Socket.io & Node.js', role: 'Bi-directional WebSocket streaming for sub-50ms chat delivery' },
        { name: 'MongoDB & Mongoose', role: 'Document persistence for chat rooms, message logs, and user profiles' },
        { name: 'Cloudinary CDN', role: 'Encrypted media file sharing and asset optimization pipeline' }
      ],
      caseStudy: {
        problem: 'Modern remote teams rely on fragmented tooling—switching back and forth between separate apps for text chat, video meetings, voice note transcription, and AI assistance.',
        solution: 'Talk-Sphere unifies real-time WebSockets, WebRTC P2P audio/video calling, and a streaming Google Gemini AI assistant inside a cohesive glassmorphic web workspace.',
        architecture: 'Engineered as a decoupled MERN stack application. The Node/Express backend coordinates signaling for WebRTC peer connections and maintains low-latency Socket.io event channels. Google Gemini API powers AI stream generation, and WaveSurfer.js renders canvas audio frequencies on the client.',
        challenges: 'Managing complex WebRTC peer connection states (ICE candidate exchange and offer/answer negotiation) alongside active socket reconnections, while maintaining streaming UI updates from Gemini without UI freezing.',
        learnings: 'Mastered WebRTC media streams, Google Gemini LLM API streaming integration, canvas audio processing with WaveSurfer.js, and resilient WebSocket state machines.'
      }
    },
    {
      id: 'glam-beauty',
      title: 'Glam Beauty',
      category: 'Full Stack',
      filterCategories: ['Full Stack', 'E-Commerce & Logistics'],
      badges: ['Razorpay Payment SDK', 'Recharts Analytics', 'MongoDB Aggregations', '4-Role RBAC Portals'],
      tags: ['React', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay SDK', 'Recharts', 'Tailwind CSS', '2FA Security'],
      image: glamBeautyImg,
      description: 'An enterprise-grade e-commerce & retail platform featuring dual-portal architecture (customer storefront + super admin control panel), Razorpay SDK payment checkout, real-time business analytics dashboards with MongoDB aggregation pipelines & Recharts, and low-stock alerts.',
      liveUrl: 'https://beauty-glam-five.vercel.app',
      githubUrl: 'https://github.com/raju95yadav/beauty-glam',
      metrics: [
        { label: 'Checkout Engine', value: 'Razorpay SDK' },
        { label: 'Live Analytics', value: 'Recharts + Aggregations' },
        { label: 'Role Portals', value: '4 User Types (RBAC)' },
        { label: 'State Manager', value: 'Redux Toolkit' }
      ],
      features: [
        'Dual-portal architecture: interactive customer storefront and data-rich super admin management control panel',
        'Seamless checkout flow integrating Razorpay payment gateway SDK with automated transaction verification',
        'Live business analytics dashboards visualizing revenue, order velocity, and sales trends using MongoDB aggregation pipelines and Recharts',
        'Role-based access control (RBAC) with JWT tokens and 2FA authentication for administrative control panels',
        'Complete inventory and order management system handling product updates, low-stock alerts, and real-time order tracking',
        'Global shopping cart and multi-portal state synchronization powered by Redux Toolkit'
      ],
      techDetails: [
        { name: 'Razorpay SDK', role: 'Secure end-to-end payment gateway checkout & webhook order reconciliation' },
        { name: 'Recharts & Dashboards', role: 'Interactive visualization of revenue, sales trends, and order metrics' },
        { name: 'MongoDB Aggregations', role: 'Multi-stage aggregation pipelines for high-performance business analytics' },
        { name: 'Redux Toolkit', role: 'Centralized global store for cart state, auth tokens, and portal views' },
        { name: 'Node.js & Express.js', role: 'RESTful API gateway enforcing role-based middleware access controls' },
        { name: 'Cloudinary & Tailwind', role: 'Optimized product image CDN hosting and responsive UI design' }
      ],
      caseStudy: {
        problem: 'Traditional retail stores face bottlenecks when order fulfillment, vendor inventory adjustments, and payment verification aren’t synchronized in real time with business analytics.',
        solution: 'Glam Beauty solves this with a unified e-commerce platform combining Razorpay payment checkout, real-time order tracking, and live MongoDB aggregation dashboards rendered with Recharts.',
        architecture: 'Powered by Node.js/Express REST APIs with MongoDB document database. Aggregation pipelines summarize sales and stock velocity for super admins, while Razorpay SDK handles encrypted payment transactions. Redux Toolkit synchronizes shopping cart, active auth session, and role views.',
        challenges: 'Writing high-efficiency MongoDB aggregation pipelines that calculate revenue metrics and low-stock alerts without locking collections, plus architecting secure server-side verification of Razorpay webhook signatures.',
        learnings: 'Deepened expertise in Razorpay SDK payment flows, Recharts interactive data visualization, advanced MongoDB pipeline operators ($group, $lookup, $facet), and Redux Toolkit state slices.'
      }
    }
  ];

  const filterOptions = ['All', 'Full Stack', 'Real-Time & AI', 'E-Commerce & Logistics'];

  // Handle Search and Filter
  const filteredProjects = projectsData.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = selectedFilter === 'All' || 
      project.category === selectedFilter || 
      project.filterCategories.includes(selectedFilter);

    return matchesSearch && matchesFilter;
  });

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-12 relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/60 dark:border-cyan-500/25 mb-3 shadow-sm">
          <Sparkles className="text-indigo-600 dark:text-cyan-400" size={14} />
          <span className="text-xs font-semibold text-indigo-700 dark:text-cyan-300 uppercase tracking-wider">
            Production Full-Stack Applications
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <span>Featured Projects & Case Studies</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-400 mx-auto mt-4 rounded-full"></div>
        <p className="mt-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
          Production-grade applications built with WebRTC, Google Gemini AI, Razorpay payments, real-time WebSockets, Redux Toolkit, and MongoDB aggregation pipelines.
        </p>
      </div>

      {/* Filters & Search Control Header */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center mb-10">
        
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 bg-slate-100/90 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                selectedFilter === opt
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800/60'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80 flex-shrink-0">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search WebRTC, Gemini, Razorpay, tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-800 dark:text-slate-100 text-sm transition-all shadow-sm"
          />
        </div>

      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group glass rounded-3xl overflow-hidden shadow-xl border border-slate-200/70 dark:border-slate-800/80 hover:border-cyan-500/40 dark:hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              {/* Image Preview */}
              <div className="relative h-56 sm:h-64 overflow-hidden border-b border-slate-100 dark:border-slate-800/70">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
                
                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm border border-white/10">
                    {project.category}
                  </span>
                </div>

                {/* Bottom Overlay Specs */}
                <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5">
                  {project.badges.slice(0, 3).map((badge, bIdx) => (
                    <span key={bIdx} className="bg-slate-900/90 backdrop-blur-md text-cyan-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-cyan-500/30">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Metrics Quick Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-slate-100/80 dark:bg-slate-900/70 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
                    {project.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="text-left">
                        <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">{m.label}</span>
                        <span className="text-xs font-bold text-indigo-600 dark:text-cyan-300">{m.value}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Tag List */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/50 text-slate-700 dark:text-slate-300 hover:text-cyan-300 rounded-lg transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions Grid */}
                <div className="grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-800/70 pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-300 font-semibold text-xs sm:text-sm transition-all"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    <span>Repo</span>
                  </a>
                  
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-300 font-semibold text-xs sm:text-sm transition-all"
                  >
                    <ExternalLink size={16} />
                    <span>Live</span>
                  </a>

                  <button
                    onClick={() => handleOpenModal(project)}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:from-indigo-500 hover:to-cyan-500 font-semibold text-xs sm:text-sm shadow-md shadow-indigo-600/20 hover:shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <FileText size={16} />
                    <span>Case Study</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 text-center py-12 glass border border-slate-200 dark:border-slate-800 rounded-3xl">
            <p className="text-slate-500 dark:text-slate-400 font-medium">No projects found matching "{searchQuery}"</p>
          </div>
        )}
      </div>

      {/* Comprehensive Tabbed Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default Projects;


