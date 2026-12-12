import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const lmsAiFeatures = [
  "Role-based authentication",
  "Course management",
  "Video lessons",
  "Student enrollment",
  "Learning progress tracking",
  "Rule-based course recommendations",
  "Comments and interactions",
  "Admin dashboard",
  "Course certificates",
];

const lmsAiTech = [
  "React",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "REST API",
  "JWT",
  "Tailwind CSS",
];

const screenshots = [
  {
    src: "/projects/lms-ai-login-page.png",
    alt: "LMS-AI authentication page",
    title: "Authentication Interface",
  },
  {
    src: "/projects/lms-ai-teacher-dashboard.png",
    alt: "LMS-AI teacher dashboard",
    title: "Teacher Dashboard",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6" aria-labelledby="projects-heading">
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
            My recent work
          </p>
          <h2 id="projects-heading" className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-[#38BDB2]">Projects</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            A selection of academic and personal projects demonstrating
            my development experience and problem-solving abilities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="bg-[#162033] rounded-3xl border border-white/10 overflow-hidden"
        >
          <div className="relative group overflow-hidden">
            <motion.img
              src="/projects/lms-ai-home-page.png"
              alt="LMS-AI landing page"
              className="w-full h-[300px] md:h-[480px] object-cover object-top transition duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="absolute top-5 left-5">
              <span className="bg-[#38BDB2] text-[#0B1120] px-4 py-2 rounded-full text-sm font-semibold">
                Graduation Project
              </span>
            </div>
          </div>

          <div className="p-7 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="flex flex-col md:flex-row justify-between gap-6 mb-8"
            >
              <div>
                <p className="text-[#38BDB2] uppercase tracking-widest text-sm font-semibold mb-3">
                  Full-Stack Web Application
                </p>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  LMS-AI <span className="sr-only">(Learning Management System with Intelligent Course Recommendation)</span>
                </h3>
                <p className="text-gray-400 leading-8 max-w-3xl">
                  A full-stack Learning Management System featuring
                  rule-based intelligent course recommendations.
                </p>
              </div>

              <div className="flex gap-3 items-start flex-wrap">
                <a
                  href="https://github.com/jawad-amiri/Learning-Management-System-with-Intelligent-Course-Recommendation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#38BDB2] text-[#0B1120] px-5 py-3 rounded-lg font-semibold hover:bg-[#2da99f] transition focus:outline-none focus:ring-2 focus:ring-[#38BDB2] focus:ring-offset-2 focus:ring-offset-[#162033]"
                >
                  <FaGithub size={19} />
                  View on GitHub
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="mb-9"
            >
              <h4 className="text-white font-semibold mb-4">Technologies Used</h4>
              <div className="flex flex-wrap gap-3">
                {lmsAiTech.map((skill) => (
                  <span
                    key={skill}
                    className="bg-[#0B1120] border border-white/10 text-gray-300 px-4 py-2 rounded-lg text-sm hover:border-[#38BDB2]/50 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
              className="mb-10"
            >
              <h4 className="text-white font-semibold mb-5">Key Features</h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {lmsAiFeatures.map((feature) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex items-center gap-3 text-gray-400 text-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#38BDB2] shrink-0" />
                    {feature}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            >
              <h4 className="text-white font-semibold mb-5">Application Preview</h4>
              <div className="grid md:grid-cols-2 gap-6">
                {screenshots.map((shot, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                    className="overflow-hidden rounded-xl border border-white/10 group"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="w-full h-64 object-cover object-top hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                    <p className="text-gray-400 text-sm p-4 bg-[#0B1120]">{shot.title}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
