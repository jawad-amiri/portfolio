import { motion } from "framer-motion";
import { Download, Code2, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 px-6"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-[#38BDB2] font-medium tracking-widest uppercase text-sm mb-5"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Jawad
            <span className="text-[#38BDB2]"> Amiri</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            className="text-2xl md:text-3xl text-gray-300 font-medium mb-6"
          >
            Junior Full-Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="text-gray-400 leading-8 text-lg max-w-xl mb-9"
          >
            A Computer Engineering graduate passionate about building
            modern web applications and practical software solutions
            using React, Node.js, Express.js, and PostgreSQL.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="flex items-center gap-2 bg-[#38BDB2] text-[#0B1120] px-6 py-3 rounded-lg font-semibold hover:bg-[#2da99f] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120]"
            >
              View My Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/Jawad-Amiri-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/20 px-6 py-3 rounded-lg font-semibold hover:border-[#38BDB2] hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120]"
            >
              Download CV
              <Download size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
            className="flex items-center gap-6 mt-12"
          >
            <a
              href="https://github.com/jawad-amiri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded-full p-2"
              aria-label="GitHub"
            >
              <FaGithub size={23} />
            </a>

            <a
              href="https://linkedin.com/in/jawad-amiri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded-full p-2"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={23} />
            </a>

            <a
              href="https://github.com/jawad-amiri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded-full p-2"
              aria-label="Contact Jawad on GitHub"
            >
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex justify-center items-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full border border-[#38BDB2]/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-5 rounded-full border border-[#F26A4B]/30"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#38BDB2]/20 to-[#F26A4B]/10 flex items-center justify-center">
              <Code2 size={120} className="text-[#38BDB2]" strokeWidth={1} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
              className="absolute -bottom-3 right-0 bg-[#162033] border border-white/10 px-5 py-3 rounded-xl shadow-xl"
            >
              <p className="text-[#38BDB2] font-semibold">Full-Stack Developer</p>
              <p className="text-gray-400 text-xs mt-1">React • Node.js • PostgreSQL</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
