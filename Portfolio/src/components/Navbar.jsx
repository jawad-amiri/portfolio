import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#0B1120]/95 backdrop-blur-lg transition-all duration-300 ${
        scrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.3)]" : ""
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded">
          Jawad<span className="text-[#38BDB2]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm text-gray-300" role="menubar">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-[#38BDB2] transition relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#38BDB2] after:transition-all hover:after:w-full focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
              role="menuitem"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 bg-[#38BDB2] text-[#0B1120] px-5 py-2.5 rounded-lg font-semibold hover:bg-[#2da99f] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120]"
          role="menuitem"
        >
          Let's Talk
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded p-2"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      <motion.div
        id="mobile-menu"
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        className="md:hidden bg-[#101827] border-t border-white/10 px-6 overflow-hidden"
        role="navigation"
        aria-label="Mobile navigation"
      >
        {menuOpen && (
          <div className="py-5">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-gray-300 hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#101827] rounded"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </motion.div>
    </motion.nav>
  );
}