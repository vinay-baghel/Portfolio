
import { motion } from "framer-motion";
import { Code2, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "WellMate AI",
    category: "AI-Powered Full Stack Development",
    description:
      "An AI-powered interview preparation platform where users can practice mock interviews, get AI-based answer evaluations, analyze resumes, and track their performance through analytics.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
      "JWT",
    ],
    github: "https://github.com/vinay-baghel/Wellmate-ai",
    liveDemo: "https://7d9c47fe.wellmate-ai.pages.dev/",
    color: "from-emerald-950 to-teal-950",
  },


];

const ProjectSection = () => {
  return (
    <section
      id="projects"
      className="w-full bg-gray-50 px-5 py-24 transition-colors duration-300 dark:bg-[#08080c] sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400">
              My Work
            </p>

            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Featured{" "}
              <span className="text-purple-600 dark:text-purple-400">
                Projects.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-gray-600 dark:text-gray-400">
            A collection of projects where I turn ideas into functional
            and meaningful digital experiences.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/5 dark:border-white/10 dark:bg-[#101014] dark:hover:border-purple-500/40"
            >
              {/* Visual */}
              <div
                className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
              >
                <span className="absolute left-5 top-5 text-[11px] font-semibold tracking-widest text-purple-200">
                  PROJECT / {project.number}
                </span>

                <ArrowUpRight
                  className="absolute right-5 top-5 text-gray-300 transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  size={20}
                />

                <h3 className="relative max-w-[90%] break-words text-center text-3xl font-black tracking-wider text-white/15 sm:text-4xl">
                  {project.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400">
                  {project.category}
                </p>

                <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mb-5 min-h-[72px] text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-[10px] font-medium text-gray-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-gray-200 pt-4 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">

                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-purple-600 dark:hover:text-purple-400"
                  >
                    <Code2 size={14} />
                    Source Code
                    <ArrowUpRight size={12} />
                  </a>

                  {/* Live Demo */}
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-purple-600 dark:hover:text-purple-400"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                    <ArrowUpRight size={12} />
                  </a>

                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
