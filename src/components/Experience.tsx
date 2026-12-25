
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const experiences = [
  {
    icon: GraduationCap,
    type: "Education",
    title: "Master of Computer Applications",
    organization: "Madhav Institute of Technology & Science",
    duration: "2025 – 2027",
    description:
      "Pursuing MCA with a focus on software development, programming fundamentals, and modern web technologies.",
    tags: ["MCA", "Computer Applications"],
  },
  {
    icon: Code2,
    type: "Development Journey",
    title: "Full Stack Web Development",
    organization: "Self Learning & Practical Projects",
    duration: "Ongoing",
    description:
      "Building responsive frontend interfaces and full-stack applications while learning React, TypeScript, Node.js, Express, and MongoDB.",
    tags: ["React", "TypeScript", "Node.js", "MongoDB"],
  },
  {
    icon: BriefcaseBusiness,
    type: "Project Experience",
    title: "Practical Project Development",
    organization: "Personal & Academic Projects",
    duration: "Ongoing",
    description:
      "Developing projects including YVENUE, an LMS platform, a consultancy website, and a password manager.",
    tags: ["Full Stack", "REST APIs", "Git & GitHub"],
  },
];

const Experience = () => {
  return (
    <section className="w-full bg-white px-5 py-24 transition-colors duration-300 dark:bg-[#08080c] sm:px-8">
      <div className="mx-auto w-full max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400">
            My Journey
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Education &{" "}
            <span className="text-purple-600 dark:text-purple-400">
              Experience.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            My academic background and continuous journey of learning,
            building, and improving as a developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-3xl">

          <div className="absolute bottom-8 left-[21px] top-8 w-px bg-gradient-to-b from-purple-500 via-purple-500/40 to-transparent" />

          <div className="space-y-8">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex gap-5"
                >
                  {/* Timeline Icon */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-50 text-purple-600 dark:bg-[#171020] dark:text-purple-400">
                    <Icon size={19} />
                  </div>

                  {/* Content Card */}
                  <div className="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition duration-300 hover:border-purple-400/50 dark:border-white/10 dark:bg-white/[0.025] dark:shadow-none dark:hover:border-purple-500/30 sm:p-6">

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-purple-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                        {item.type}
                      </span>

                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-purple-700 dark:text-purple-300">
                      {item.organization}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[10px] text-gray-600 dark:border-white/10 dark:bg-transparent dark:text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
