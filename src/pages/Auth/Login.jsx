import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate small delay for premium feel
    setTimeout(() => {
      const result = login(username, password);
      if (result.success) {
        if (result.redirect === "/admin") {
          navigate("/admin/dashboard");
        } else {
          navigate(result.redirect);
        }
      } else {
        setError(result.message);
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-y-auto font-sans py-12"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Overlay - Darkened for readability */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"></div>

      {/* Fixed Navigation Logo & Back Button */}
      <div className="fixed top-0 left-0 right-0 z-50 p-6 lg:p-10 flex items-center justify-between lg:justify-start lg:gap-8 bg-transparent">
        <div 
          className="text-2xl lg:text-3xl font-black text-white cursor-pointer hover:text-[#aa3bff] transition-all tracking-tighter"
          onClick={() => navigate("/")}
        >
          SIMS.
        </div>
        <button
          onClick={() => navigate("/")}
          className="group flex items-center gap-2 text-[10px] lg:text-xs font-black uppercase tracking-widest text-white/70 hover:text-white transition-all bg-white/5 hover:bg-white/10 px-4 lg:px-5 py-2 lg:py-2.5 rounded-[12px] border border-white/10"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row items-center justify-center lg:justify-between min-h-screen gap-12 lg:gap-20 pt-20 lg:pt-0">
        
        {/* LEFT SECTION: Intro Text (Hidden on Mobile) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex flex-1 flex-col justify-center text-white"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#aa3bff]/20 border border-[#aa3bff]/30 rounded-full w-fit mb-8">
            <span className="w-2 h-2 bg-[#aa3bff] rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#aa3bff]">Education Platform</span>
          </div>
          <h1 className="text-6xl xl:text-7xl font-black leading-[1.1] mb-8 tracking-tight">
            Learn Smarter. <br />
            <span className="text-[#aa3bff]">Manage Better.</span>
          </h1>
          <p className="text-xl text-white/60 font-medium max-w-lg leading-relaxed">
            A comprehensive integrated system to optimize every academic process, connecting knowledge and people.
          </p>
        </motion.div>

        {/* RIGHT SECTION: Login Card (Centered on Mobile) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-[540px] bg-white rounded-[1.5rem] lg:rounded-[2rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)] p-6 sm:p-12 lg:p-14 flex flex-col border border-white/20 relative my-auto"
        >
          {/* Header */}
          <div className="mb-6 lg:mb-8 text-center lg:text-left">
            <h2 className="text-2xl lg:text-3xl font-black text-[#08060d] mb-2 lg:mb-3 tracking-tight">
              Welcome Back
            </h2>
            <p className="text-[#6b6375] font-medium text-xs lg:text-sm">
              Student Information System - Please sign in.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4 lg:space-y-6 mt-2 lg:mt-4">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-500 text-[10px] lg:text-[11px] font-black uppercase tracking-wider bg-red-50 p-3 lg:p-4 rounded-[12px] border border-red-100 flex items-center gap-3"
                >
                  <div className="w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] shrink-0">!</div>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-[#08060d]/40 ml-1">
                Username / Email
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your ID or email"
                className="w-full px-4 lg:px-5 py-3 lg:py-4 bg-[#f9fafb] border border-[#e5e7eb] rounded-[12px] lg:rounded-[16px] outline-none focus:ring-4 focus:ring-[#aa3bff]/5 focus:border-[#aa3bff] focus:bg-white transition-all text-[#08060d] font-bold text-sm"
                required
              />
            </div>

            <div className="space-y-2 relative">
              <div className="flex justify-between items-center mb-1 px-1">
                <label className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-[#08060d]/40">
                  Password
                </label>
                <button 
                  type="button"
                  className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.1em] text-[#aa3bff] hover:text-[#9333ea] transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 lg:px-5 py-3 lg:py-4 bg-[#f9fafb] border border-[#e5e7eb] rounded-[12px] lg:rounded-[16px] outline-none focus:ring-4 focus:ring-[#aa3bff]/5 focus:border-[#aa3bff] focus:bg-white transition-all text-[#08060d] font-bold text-sm [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#aa3bff] transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#08060d] hover:bg-[#1a1724] text-white font-black uppercase tracking-[0.2em] text-[10px] lg:text-xs py-4 lg:py-5 rounded-[12px] lg:rounded-[16px] transition-all active:scale-[0.98] mt-4 shadow-xl shadow-black/10 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign In Now
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.span>
                </>
              )}
            </button>
          </form>

          {/* Bottom Info */}
          <div className="mt-6 lg:mt-10 pt-6 lg:pt-8 border-t border-[#f3f4f6] text-center">
            <p className="text-[10px] lg:text-[11px] font-bold text-[#6b6375]">
              Don't have an account? <span className="text-[#aa3bff] cursor-pointer hover:underline">Contact Office</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
