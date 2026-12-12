import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6">
      <motion.div
        className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <a href="#home" className="text-xl font-bold focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded">
          Jawad<span className="text-[#38BDB2]">.</span>
        </a>

        <p className="text-gray-500 text-sm text-center">
          Copyright {new Date().getFullYear()} Jawad Amiri. All rights reserved.
        </p>

        <motion.a
          href="#home"
          className="text-gray-400 hover:text-[#38BDB2] text-sm transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Back to top
        </motion.a>
      </motion.div>
    </footer>
  );
}
