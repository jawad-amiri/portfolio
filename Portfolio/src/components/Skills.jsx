import { motion } from "framer-motion";
import { Monitor, Server, Database, Code2, BriefcaseBusiness, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Monitor,
    color: "text-[#38BDB2]",
    skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "text-[#F26A4B]",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Database Management",
    icon: Database,
    color: "text-[#F26A4B]",
    skills: ["PostgreSQL", "MySQL", "SQL", "Database Design"],
  },
  {
    title: "Programming",
    icon: Code2,
    color: "text-[#38BDB2]",
    skills: ["JavaScript", "Java", "C++", "Object-Oriented Programming"],
  },
  {
    title: "Tools &amp; Technologies",
    icon: BriefcaseBusiness,
    color: "text-[#F26A4B]",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "Currently Learning",
    icon: Globe,
    color: "text-[#38BDB2]",
    skills: ["Advanced React", "TypeScript", "Full-Stack Development"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#101827]" aria-labelledby="skills-heading">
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
            What I work with
          </p>
          <h2 id="skills-heading" className="text-4xl md:text-5xl font-bold">
            Technical <span className="text-[#38BDB2]">Skills</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 20 },
                }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#162033] p-7 rounded-2xl border border-white/5 hover:border-[#38BDB2]/50 transition duration-300"
              >
                <Icon size={32} className={`${category.color} mb-5`} />
                <h3 className="text-xl font-semibold mb-5">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-[#0B1120] text-gray-300 text-sm px-3 py-2 rounded-lg border border-white/5 hover:border-[#38BDB2]/30 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
