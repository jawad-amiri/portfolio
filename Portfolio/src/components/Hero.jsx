import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="grain relative overflow-hidden px-6 pt-32 pb-20 md:pt-40 md:pb-28" aria-labelledby="hero-heading">
      <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#72f1d1]/10 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#ff8b6b]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#72f1d1]/25 bg-[#72f1d1]/5 px-4 py-2 text-sm text-[#b9fff0]"><Sparkles size={15} /> Available for junior opportunities</div>
          <p className="section-kicker mb-4">Hello, I&apos;m</p>
          <h1 id="hero-heading" className="max-w-4xl text-6xl font-black leading-[.92] tracking-[-.06em] md:text-8xl">Jawad <span className="text-[#72f1d1]">Amiri.</span></h1>
          <p className="mt-8 max-w-2xl text-2xl font-medium leading-tight text-slate-200 md:text-3xl">Computer Engineering graduate &amp; <span className="text-[#ffab91]">Junior Full-Stack Developer.</span></p>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">I build practical, user-friendly web applications with React, Node.js, Express.js, and PostgreSQL.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-[#72f1d1] px-6 py-3.5 font-bold text-[#080b16] transition hover:-translate-y-1 hover:bg-[#a1ffe9]">Explore my work <ArrowUpRight size={18} /></a>
            <a href="/Jawad-Amiri-CV.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-bold transition hover:-translate-y-1 hover:border-[#72f1d1] hover:text-[#72f1d1]">Download CV <Download size={18} /></a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-slate-400">
            <a href="https://github.com/jawad-amiri" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-[#72f1d1]"><FaGithub size={21} /></a>
            <a href="https://linkedin.com/in/jawad-amiri" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-[#72f1d1]"><FaLinkedin size={21} /></a>
            <a href="#contact" className="ml-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-[#72f1d1]">Let&apos;s connect <ArrowDown size={15} /></a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .12, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-[27rem]">
          <div className="absolute -inset-5 rounded-[2.5rem] border border-[#72f1d1]/20 rotate-6" />
          <div className="glass relative flex aspect-[4/5] items-end overflow-hidden rounded-[2.2rem] p-7">
            <img src="/images/jawad-profile.jpg" alt="Jawad Amiri" width="1080" height="1350" loading="eager" decoding="async" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b16] via-[#080b16]/20 to-transparent" />
            <div className="relative"><p className="section-kicker mb-2">Building with purpose</p><p className="text-2xl font-bold">Ideas into interfaces.</p></div>
            <span className="absolute right-6 top-6 rounded-full bg-[#ff8b6b] px-3 py-1 text-xs font-black text-[#080b16]">01 / 04</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
