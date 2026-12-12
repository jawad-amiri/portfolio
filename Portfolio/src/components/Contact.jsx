import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6" aria-labelledby="contact-heading">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mb-10"
        >
          <p className="text-[#38BDB2] uppercase tracking-widest text-sm font-semibold mb-3">
            Get in touch
          </p>
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work <span className="text-[#38BDB2]">Together</span>
          </h2>
          <p className="text-gray-400 leading-8 max-w-2xl mx-auto">
            I'm interested in junior software development opportunities
            and collaborating on meaningful projects. Feel free to
            contact me.
          </p>
        </motion.div>

        <motion.a
          href="https://github.com/jawad-amiri"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-3 bg-[#38BDB2] text-[#0B1120] px-8 py-4 rounded-xl font-semibold hover:bg-[#2da99f] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120]"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Mail size={20} />
          Contact Me on GitHub
          <ArrowUpRight size={20} />
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="flex justify-center gap-7 mt-12"
        >
          <motion.a
            href="https://github.com/jawad-amiri"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded-full p-2"
            aria-label="GitHub"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub size={25} />
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/jawad-amiri"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#38BDB2] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded-full p-2"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaLinkedin size={25} />
          </motion.a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="text-gray-500 text-sm mt-10"
        >
          📍 Kabul, Afghanistan
        </motion.p>
      </motion.div>
    </section>
  );
}
