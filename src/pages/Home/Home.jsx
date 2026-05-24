import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, animate, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import heroImg from '../../assets/hero.png';

// Component for animating numbers from 0 to target
const AnimatedNumber = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const node = ref.current;
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          node.textContent = Math.round(value).toLocaleString() + suffix;
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

const Home = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      title: "Student Management",
      desc: "Centralized record keeping, academic progress tracking, and personal data management.",
      icon: "👤"
    },
    {
      title: "Academic Management",
      desc: "Course registration, intuitive scheduling, and academic pathway monitoring.",
      icon: "📚"
    },
    {
      title: "Grading Portal",
      desc: "Instant access to academic results, training records, and real-time notifications.",
      icon: "📊"
    }
  ];

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, ease: "backOut" }
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#6b6375] font-sans selection:bg-purple-100 overflow-x-hidden">
      {/* Navigation Bar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-[100] bg-white/90 backdrop-blur-lg border-b border-[#e5e4e7] px-4 md:px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-black text-[#aa3bff] cursor-pointer tracking-tighter"
            onClick={() => navigate('/')}
          >
            SIMS.
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-black uppercase tracking-widest text-[10px]">
            <a href="#about" className="hover:text-[#aa3bff] transition-colors">About Us</a>
            <a href="#features" className="hover:text-[#aa3bff] transition-colors">Features</a>
            <button 
              onClick={() => navigate('/login')}
              className="bg-[#aa3bff] hover:bg-[#9333ea] text-white px-6 py-2.5 rounded-full shadow-lg shadow-purple-200 transition-all active:scale-95"
            >
              Login
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            className="md:hidden p-2 text-[#08060d] hover:bg-gray-100 rounded-xl transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-6 font-black uppercase tracking-[0.2em] text-xs">
                <a 
                  href="#about" 
                  className="hover:text-[#aa3bff]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About Us
                </a>
                <a 
                  href="#features" 
                  className="hover:text-[#aa3bff]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Features
                </a>
                <button 
                  onClick={() => {
                    navigate('/login');
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-[#aa3bff] text-white py-4 rounded-2xl shadow-xl shadow-purple-100 flex items-center justify-center gap-2"
                >
                  Login <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <main className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <motion.section 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row items-center justify-between py-12 md:py-24 gap-12 lg:gap-20"
        >
          <div className="flex-1 text-center md:text-left order-2 md:order-1">
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-7xl font-black text-[#08060d] leading-[1.1] mb-6 tracking-tight"
            >
              Student Information <br />
              <span className="text-[#aa3bff]">Management System</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-base sm:text-lg lg:text-xl text-[#6b6375] mb-10 max-w-xl mx-auto md:mx-0 font-medium leading-relaxed"
            >
              A comprehensive integrated platform for digitizing management processes, connecting Schools, Faculty, and Students efficiently.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            >
              <button className="w-full sm:w-auto px-10 py-4 bg-[#aa3bff] text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-purple-200 hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-purple-300 transition-all active:scale-95">
                Explore Now
              </button>
              <button className="w-full sm:w-auto px-10 py-4 border-2 border-[#e5e4e7] text-[#08060d] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-gray-50 hover:border-[#aa3bff] transition-all active:scale-95">
                Contact Support
              </button>
            </motion.div>
          </div>
          <motion.div 
            variants={scaleUp}
            className="flex-1 relative flex justify-center order-1 md:order-2"
          >
            <div className="relative w-[220px] sm:w-[300px] md:w-[400px]">
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <img src={heroImg} alt="SIMS Visual" className="w-full h-auto drop-shadow-2xl" />
              </motion.div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-100 rounded-full blur-3xl opacity-60 hidden sm:block" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-60 hidden sm:block" />
            </div>
          </motion.div>
        </motion.section>

        {/* Statistics Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 p-6 sm:p-12 bg-white rounded-[2rem] sm:rounded-[3rem] border border-gray-100 text-center mb-20 sm:mb-24 shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
        >
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl lg:text-5xl font-black text-[#aa3bff]">
              <AnimatedNumber value={15000} suffix="+" />
            </div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-black text-[#6b6375]/60 mt-2">Active Students</div>
          </div>
          <div className="space-y-1 md:border-x border-gray-100 px-2 sm:px-4">
            <div className="text-2xl sm:text-3xl lg:text-5xl font-black text-[#aa3bff]">
              <AnimatedNumber value={800} suffix="+" />
            </div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-black text-[#6b6375]/60 mt-2">Faculty Members</div>
          </div>
          <div className="space-y-1 col-span-2 md:col-span-1 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
            <div className="text-2xl sm:text-3xl lg:text-5xl font-black text-[#aa3bff]">
              <AnimatedNumber value={99.9} suffix="%" />
            </div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-black text-[#6b6375]/60 mt-2">System Reliability</div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <section id="features" className="py-12 sm:py-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#08060d] mb-4 tracking-tight">Smart Solutions</h2>
            <p className="max-w-2xl mx-auto font-medium opacity-70 text-sm sm:text-base">Optimize all academic tasks on a single, unified platform.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {features.map((f, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="p-8 rounded-[2rem] border border-[#e5e4e7] hover:border-[#aa3bff] transition-all group bg-white relative overflow-hidden shadow-sm hover:shadow-xl"
              >
                <div className="text-4xl mb-6 relative z-10">{f.icon}</div>
                <h3 className="text-xl font-black text-[#08060d] mb-3 group-hover:text-[#aa3bff] transition-colors relative z-10">{f.title}</h3>
                <p className="leading-relaxed font-medium text-sm text-[#6b6375]/80 relative z-10">{f.desc}</p>
                {/* Background Accent */}
                <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-purple-50 rounded-full transition-transform group-hover:scale-150" />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* About University */}
        <section id="about" className="py-12 sm:py-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-[#08060d] rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-16 text-white flex flex-col md:flex-row items-center gap-10 sm:gap-12 overflow-hidden relative"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#aa3bff]/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="flex-1 relative z-10 text-center md:text-left">
              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-white tracking-tight"
              >
                About Our University
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 font-medium"
              >
                With a pioneering mission in digital education, we constantly upgrade SIMS to provide the best experience for students in their pursuit of knowledge.
              </motion.p>
              <motion.ul 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4 inline-block text-left"
              >
                {[
                  "Absolute Data Security",
                  "Access Anytime, Anywhere",
                  "24/7 Technical Support"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    variants={fadeInUp}
                    className="flex items-center gap-3 font-bold text-xs sm:text-sm"
                  >
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-[#aa3bff] rounded-full flex items-center justify-center text-[8px] sm:text-[10px]">✅</span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="flex-1 w-full bg-white/5 border border-white/10 backdrop-blur-sm h-64 sm:h-96 rounded-3xl flex flex-col items-center justify-center relative group"
            >
              <div className="w-16 h-16 bg-[#aa3bff] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
              </div>
              <p className="mt-4 text-[10px] font-black uppercase tracking-widest text-white/40">Watch Intro Video</p>
            </motion.div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-[#e5e4e7] mt-10 sm:mt-20 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          <div className="col-span-1 lg:col-span-2">
            <div className="text-2xl font-black text-[#aa3bff] mb-6 tracking-tighter">SIMS.</div>
            <p className="max-w-xs text-sm font-medium text-[#6b6375] leading-relaxed">
              A modern educational management system for future generations. Integrating AI and Big Data to optimize academic processes.
            </p>
          </div>
          <div>
            <h4 className="font-black text-[#08060d] text-xs uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3 text-xs font-bold text-[#6b6375]/70">
              <li><a href="#" className="hover:text-[#aa3bff] transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-[#aa3bff] transition-colors">News</a></li>
              <li><a href="#" className="hover:text-[#aa3bff] transition-colors">Admissions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-[#08060d] text-xs uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-3 text-xs font-bold text-[#6b6375]/70">
              <li className="flex flex-col">
                <span className="text-[9px] uppercase opacity-50">Email</span>
                <span>support@sims.edu</span>
              </li>
              <li className="flex flex-col">
                <span className="text-[9px] uppercase opacity-50">Hotline</span>
                <span>1900 1234</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 sm:mt-16 pt-8 border-t border-gray-200 text-center text-[9px] font-black uppercase tracking-[0.2em] text-[#6b6375]/40">
          © 2026 Student Information Management System. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;