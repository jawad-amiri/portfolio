import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-[#101827]" aria-labelledby="education-heading">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <p className="text-[#38BDB2] uppercase tracking-widest text-sm font-semibold mb-3">
            My academic background
          </p>
          <h2 id="education-heading" className="text-4xl md:text-5xl font-bold">
            Education
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="border-l-2 border-[#38BDB2] pl-8 relative max-w-2xl"
        >
          <div className="absolute -left-[9px] top-1 w-4 h-4 bg-[#38BDB2] rounded-full" />
          <p className="text-[#38BDB2] text-sm font-semibold mb-3">Graduated</p>
          <h3 className="text-2xl font-bold mb-3">Bachelor of Computer Engineering</h3>
          <h4 className="text-gray-300 mb-3">Kabul Polytechnic University</h4>
          <p className="text-gray-400 leading-7">
            Studied computer engineering with a focus on programming,
            software development, databases, and computer systems.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
