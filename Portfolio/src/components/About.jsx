import { motion } from "framer-motion";
import { GraduationCap, Code2, Database, Globe } from "lucide-react";

export default function About() {
  const stats = [
    { icon: GraduationCap, color: "text-[#38BDB2]", title: "Education", desc: "Computer Engineering" },
    { icon: Code2, color: "text-[#F26A4B]", title: "Development", desc: "Full-Stack Web" },
    { icon: Database, color: "text-[#F26A4B]", title: "Databases", desc: "PostgreSQL & MySQL" },
    { icon: Globe, color: "text-[#38BDB2]", title: "Location", desc: "Kabul, Afghanistan" },
  ];

  return (
    <section id="about" className="py-24 px-6" aria-labelledby="about-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mb-14"
        >
          <p className="text-[#38BDB2] uppercase tracking-widest text-sm font-semibold mb-3">
            Get to know me
          </p>
          <h2 id="about-heading" className="text-4xl md:text-5xl font-bold">
            About <span className="text-[#38BDB2]">Me</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h3 className="text-2xl font-semibold mb-6">Computer Engineering Graduate &amp; Developer</h3>
            <p className="text-gray-400 leading-8 mb-5">
              I am a Computer Engineering graduate from Kabul Polytechnic
              University with a strong interest in web development and
              software engineering.
            </p>
            <p className="text-gray-400 leading-8 mb-5">
              My development experience comes primarily from academic
              and personal projects, where I have worked with frontend
              and backend technologies to build practical applications.
            </p>
            <p className="text-gray-400 leading-8">
              Currently, I am focused on improving my full-stack
              development skills and building scalable, user-friendly
              web applications.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-2 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#162033] p-7 rounded-2xl border border-white/5 hover:border-[#38BDB2]/50 transition duration-300"
                >
                  <Icon className={`${stat.color} mb-4`} size={32} />
                  <h4 className="font-semibold text-lg mb-2">{stat.title}</h4>
                  <p className="text-gray-400 text-sm">{stat.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}