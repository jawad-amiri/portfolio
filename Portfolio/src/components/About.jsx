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
    <section id="about" className="grain px-6 py-28" aria-labelledby="about-heading">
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
          <p className="section-kicker mb-3">
            Get to know me
          </p>
          <h2 id="about-heading" className="text-4xl font-bold tracking-tight md:text-6xl">
            A little <span className="text-[#72f1d1]">context.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]"
        >
          <div className="glass rounded-[2rem] p-7 md:p-10">
            <img src="/images/jawad-secondary.jpg" alt="Jawad Amiri" width="1200" height="800" loading="lazy" decoding="async" className="mb-8 max-h-64 w-full rounded-2xl object-cover" onError={(event) => { event.currentTarget.remove(); }} />
            <p className="section-kicker mb-4">The person behind the code</p>
            <h3 className="mb-6 text-2xl font-semibold">Computer Engineering Graduate &amp; Developer</h3>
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
            className="grid grid-cols-2 gap-4"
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
                  className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#72f1d1]/50"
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
