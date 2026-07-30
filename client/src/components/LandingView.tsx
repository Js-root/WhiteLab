import React, { useState, useRef } from 'react';
import { ViewMode } from '../types';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface LandingViewProps {
  onNavigate: (view: ViewMode) => void;
  onOpenDemo: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onNavigate, onOpenDemo }) => {
  const [activeTool, setActiveTool] = useState<string>('edit');
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  // Scroll Progress and Parallax
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax transform for hero background
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -60]);
  const mockupScale = useTransform(scrollYProgress, [0, 0.2], [0.94, 1]);
  const mockupRotate = useTransform(scrollYProgress, [0, 0.2], [4, 0]);

  return (
    <div ref={containerRef} className="flex flex-col w-full min-h-screen text-white bg-[#050505] relative overflow-hidden">
      {/* Top Reading/Scrolling Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#FFF0B8] to-[#D4AF37] z-50 origin-left shadow-[0_0_10px_#D4AF37]"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative pt-[120px] pb-16 flex flex-col items-center justify-center overflow-hidden">
        {/* Decorative background ambient glows with parallax drift */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 pointer-events-none opacity-30 z-0">
          <div className="absolute top-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-[#D4AF37]/15 blur-[140px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[40%] rounded-full bg-white/5 blur-[120px]"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111111] rounded-full border border-[#D4AF37]/30 shadow-md hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping"></span>
            <span className="text-xs uppercase tracking-[2px] font-semibold text-white/80">WhiteLab 2.0 is now live</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight text-white leading-[1.15] max-w-[880px]"
          >
            Collaborate Visually. <br />
            <span className="text-[#D4AF37] font-normal italic bg-gradient-to-r from-[#D4AF37] via-[#FFF3C2] to-[#D4AF37] bg-clip-text text-transparent">
              Without Limits.
            </span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            The infinite, high-performance canvas built for teams that demand precision. Design, map, and iterate in a distraction-free environment where your ideas take center stage.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto"
          >
            <motion.button 
              whileHover={{ scale: 1.03, backgroundColor: '#c29d2b' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('new-session')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D4AF37] text-black font-semibold text-xs uppercase tracking-[2px] rounded-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              Start Collaborating
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.03, borderColor: 'rgba(212,175,55,0.6)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#111111] text-white font-medium text-xs uppercase tracking-[2px] rounded-sm border border-white/20 shadow-xs flex items-center justify-center gap-2 group cursor-pointer transition-all"
            >
              <span className="material-symbols-outlined text-xl text-[#D4AF37] group-hover:scale-110 transition-transform">play_circle</span>
              Watch Demo
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Product Mockup Section with Scroll Parallax & 3D Tilt */}
      <motion.section 
        style={{ scale: mockupScale, rotateX: mockupRotate }}
        className="w-full max-w-[1360px] mx-auto px-6 lg:px-12 my-8 relative z-20 perspective-1000"
      >
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-2xl bg-gradient-to-b from-[#D4AF37]/40 via-[#D4AF37]/10 to-transparent p-[1px] shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        >
          <div 
            className="w-full h-[520px] md:h-[620px] rounded-2xl bg-[#080808] overflow-hidden flex flex-col relative bg-cover bg-center transition-all duration-500 border border-white/10"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhkp5mGSQTqRmt7a9rbIrqtGP6ALi_Ff-8M-mWoYwJ78pA2OIWj0lPK8Eo-lblpxoWzZL_yR2C7DEcVE_vElHSX7yhZAnH2_qjJU2wL_DucP4rODiI1chnShzzG7KjpBicI85eHH-Op0ycWg9oxzMD5KTZg_eggUFB5OLatfZ5XQHGsf5qU3mafW3yIxG9deN6ZOVgGtUOfpzh9-zXTVNq25qTTkTtgOQW1simm7NS3pAfSchhA9GBNg')`
            }}
          >
            {/* Dark overlay tone */}
            <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

            {/* Top Interactive Banner Overlay */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center bg-[#111111]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-lg z-30">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
                <span className="text-xs font-medium text-white">Live Canvas Session: Q4 Product Architecture</span>
              </div>
              <button 
                onClick={() => onNavigate('board')}
                className="text-xs font-semibold uppercase tracking-[1px] bg-[#D4AF37] text-black px-3 py-1.5 rounded hover:bg-[#c29d2b] transition-colors flex items-center gap-1 cursor-pointer"
              >
                Enter Full Workspace
                <span className="material-symbols-outlined text-xs">open_in_full</span>
              </button>
            </div>

            {/* Simulated Interactive Floating Toolbar */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 h-14 bg-[#111111]/95 border border-white/20 rounded-xl shadow-2xl flex items-center px-3 gap-1 backdrop-blur-md z-30">
              <button 
                onClick={() => setActiveTool('select')} 
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${activeTool === 'select' ? 'bg-[#D4AF37] text-black' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                title="Select Tool"
              >
                <span className="material-symbols-outlined">near_me</span>
              </button>
              <button 
                onClick={() => setActiveTool('edit')} 
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${activeTool === 'edit' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                title="Edit Pen"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>edit</span>
              </button>
              <div className="w-[1px] h-6 bg-white/20 mx-1"></div>
              <button 
                onClick={() => setActiveTool('text')} 
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${activeTool === 'text' ? 'bg-[#D4AF37] text-black' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                title="Text Node"
              >
                <span className="material-symbols-outlined">text_fields</span>
              </button>
              <button 
                onClick={() => setActiveTool('shape')} 
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${activeTool === 'shape' ? 'bg-[#D4AF37] text-black' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                title="Shapes"
              >
                <span className="material-symbols-outlined">rectangle</span>
              </button>
              <button 
                onClick={() => setActiveTool('sticky')} 
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${activeTool === 'sticky' ? 'bg-[#D4AF37] text-black' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                title="Sticky Note"
              >
                <span className="material-symbols-outlined">sticky_note_2</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Social Proof with Staggered Scroll Entrance */}
      <section className="w-full py-16 bg-[#050505] border-t border-b border-white/10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center"
        >
          <p className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[3px] mb-8 text-center">
            Trusted by high-performance teams worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 hover:opacity-100 transition-all duration-300">
            {[
              { name: 'Vercel', icon: 'change_history' },
              { name: 'Stripe', icon: 'payments' },
              { name: 'Linear', icon: 'linear_scale' },
              { name: 'Figma', icon: 'category' },
              { name: 'Raycast', icon: 'search' }
            ].map((brand, i) => (
              <motion.div 
                key={brand.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.08, color: '#D4AF37' }}
                className="flex items-center gap-2 text-white text-xl font-serif font-bold tracking-wider cursor-pointer transition-colors"
              >
                <span className="material-symbols-outlined text-2xl text-[#D4AF37]">{brand.icon}</span>
                {brand.name}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Grid with Staggered Motion Reveal */}
      <section className="w-full py-20 bg-[#080808] relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-2xl"
          >
            <h2 className="text-3xl font-serif text-white mb-3 tracking-tight">Engineered for Flow State.</h2>
            <p className="text-base text-white/60">We removed the friction so you can focus on the work. Every interaction is optimized for speed and clarity.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: 1,
                icon: 'bolt',
                title: 'Zero Latency',
                desc: 'Built on a custom WebGL rendering engine. Pan, zoom, and draw with butter-smooth 120fps performance, regardless of board complexity.'
              },
              {
                id: 2,
                icon: 'all_out',
                title: 'Infinite Canvas',
                desc: 'No borders, no constraints. Let your architecture diagrams and brainstorming sessions expand naturally without worrying about running out of space.'
              },
              {
                id: 3,
                icon: 'shield_lock',
                title: 'Enterprise Security',
                desc: 'End-to-end encryption, SSO integration, and granular role-based access control ensure your intellectual property remains private and secure.'
              }
            ].map((feat, index) => (
              <motion.div 
                key={feat.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedFeature(feat.id)}
                className={`bg-[#111111] rounded-xl p-6 border transition-all duration-300 cursor-pointer ${
                  selectedFeature === feat.id 
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40 bg-[#161616]' 
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center text-[#D4AF37] mb-4 border border-[#D4AF37]/20">
                  <span className="material-symbols-outlined text-2xl">{feat.icon}</span>
                </div>
                <h3 className="text-lg font-serif text-white mb-2">{feat.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive Workflows with Parallax Slide-in */}
      <section className="w-full py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-28">
          {/* Row 1: Real Time Multiplayer */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-1/2 order-2 lg:order-1 relative"
            >
              <div className="w-full aspect-[4/3] rounded-2xl bg-[#111111] border border-white/10 overflow-hidden relative shadow-2xl group">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBqCQg6pki-Kn7-2FTqt-c325CiF6HC7hWDXAVzG87FwxqJIKuH3PLytigvUUQK6beMgSjBAGjDsnrxFjfw2kjs7PKtr8v661A7ZgZUFGxqrMb41IS-GrMUqAphFTlol7Qzzh66tZKHLbfwvhcDlWLtKXMcX8YCmczy7ZVr5Nhv45SdR1Zl45aDx8v6RQD5NJzE9a7c-Mr0gCPPrnnL0HaGxd7Pjzd85wnZH4tUSYDZB9iyZE_CH4O5SQ')`
                  }}
                ></div>

                {/* Animated Floating Cursor */}
                <motion.div 
                  animate={{ 
                    x: [0, 60, -30, 0], 
                    y: [0, -40, 20, 0] 
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute top-1/3 left-1/3 z-10 pointer-events-none"
                >
                  <div className="flex items-center flex-col">
                    <span className="material-symbols-outlined text-[#D4AF37] text-xl -rotate-45" style={{ fontVariationSettings: "'FILL' 1" }}>navigation</span>
                    <span className="bg-[#D4AF37] text-black text-[10px] font-bold px-2 py-0.5 rounded shadow-sm mt-1">Alex</span>
                  </div>
                </motion.div>

                {/* Secondary Cursor */}
                <motion.div 
                  animate={{ 
                    x: [0, -50, 40, 0], 
                    y: [0, 30, -20, 0] 
                  }}
                  transition={{ 
                    duration: 10, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute bottom-1/3 right-1/3 z-10 pointer-events-none"
                >
                  <div className="flex items-center flex-col">
                    <span className="material-symbols-outlined text-white text-xl -rotate-45" style={{ fontVariationSettings: "'FILL' 1" }}>navigation</span>
                    <span className="bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded shadow-sm mt-1">Sarah</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col gap-3"
            >
              <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]">Multiplayer</span>
              <h2 className="text-3xl font-serif text-white">True Real-Time Sync.</h2>
              <p className="text-base text-white/60 leading-relaxed">
                Experience presence like never before. See exactly what your team is looking at, follow their cursors in real-time, and collaborate without stepping on each other's toes.
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-sm font-medium text-white/80">
                {['Live cursor tracking', 'Audio & Video integration', 'Huddle mode for quick chats'].map((item, idx) => (
                  <motion.li 
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                    className="flex items-center gap-2.5"
                  >
                    <span className="material-symbols-outlined text-[#D4AF37] text-base">check_circle</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Row 2: Vector Tools */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-1/2 flex flex-col gap-3"
            >
              <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]">Precision Tools</span>
              <h2 className="text-3xl font-serif text-white">Vector-Perfect Creation.</h2>
              <p className="text-base text-white/60 leading-relaxed">
                Not just a sticky note app. WhiteLab includes a full suite of vector drawing tools, intelligent alignment guides, and shape snapping for creating production-ready diagrams.
              </p>
              <motion.button 
                whileHover={{ x: 6 }}
                onClick={() => onNavigate('board')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[2px] font-semibold text-[#D4AF37] mt-3 hover:underline group w-fit cursor-pointer"
              >
                Explore Toolkit 
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </motion.button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="w-full aspect-[4/3] rounded-2xl bg-[#111111] border border-white/10 overflow-hidden relative shadow-2xl group">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBV3nGwVLhZig4oV5q_Tv_6_1Axlx8N1FaLCwvUfUb0h3IZUZ89ei52Uj8h6bgIiNutE3wQCNiGMnmQTlMTCM6kZ8CGdOITG2VwGigYir2W31yhdDYc1R7LU9mtIBgwqB9g7cKsAj9_ufLbRy2rknWFBAUAt5NuxBF7lrZf9l-DKJ9RQF1alFH83s5yKfXeu2DwbbmwWbFYvcODvP83y1u3xHT1YEyYTl6mKuivwwFkCCCXMrPHiCq0-w')`
                  }}
                ></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Call To Action with Scroll Reveal */}
      <section className="w-full py-24 bg-[#080808] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-dot-grid"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-white">
            Ready to elevate your team's visual collaboration?
          </h2>
          <p className="text-base text-white/60 max-w-2xl">
            Join thousands of high-performance teams already using WhiteLab to design, plan, and build the future.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <motion.button 
              whileHover={{ scale: 1.04, backgroundColor: '#c29d2b' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('new-session')}
              className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black font-semibold text-xs uppercase tracking-[2px] rounded-sm shadow-xl cursor-pointer transition-all"
            >
              Get Started for Free
            </motion.button>
            <p className="text-xs text-white/40 uppercase tracking-widest font-medium sm:ml-2">
              No credit card required.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

