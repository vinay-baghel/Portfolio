
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "MCA Student",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Full Stack Developer",
  },
  {
    icon: Rocket,
    title: "Focus",
    description: "Building Real-World Projects",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-white px-5 py-24 transition-colors duration-300 dark:bg-[#08080c] sm:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/10" />

      <div className="relative mx-auto w-full max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400">
            Get To Know Me
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            About <span className="text-purple-600 dark:text-purple-400">Me.</span>
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full min-w-0"
          >
            <h3 className="mb-5 text-2xl font-bold leading-snug text-gray-900 dark:text-white sm:text-3xl">
              Passionate About
              <span className="text-purple-600 dark:text-purple-400">
                {" "}Building Web Experiences.
              </span>
            </h3>

            <p className="mb-4 text-sm leading-8 text-gray-600 dark:text-gray-400">
              I'm an MCA student and aspiring Full Stack Developer
              passionate about building modern, responsive, and
              user-friendly web applications.
            </p>

            <p className="mb-7 text-sm leading-8 text-gray-600 dark:text-gray-400">
              I enjoy working with React, TypeScript, Node.js, and
              MongoDB. My focus is on strengthening my development
              fundamentals and creating practical projects that solve
              real-world problems.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-purple-500"
            >
              Let's Connect
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full min-w-0 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 shadow-sm dark:border-white/10 dark:from-[#171321] dark:to-[#0e0e13] dark:shadow-none sm:p-8"
          >
            <p className="mb-5 text-[10px] font-bold tracking-[0.2em] text-purple-600 dark:text-purple-400">
              MY JOURNEY
            </p>

            <h3 className="mb-4 text-2xl font-bold leading-snug text-gray-900 dark:text-white">
              Learning. Building.
              <span className="text-purple-600 dark:text-purple-400">
                {" "}Improving.
              </span>
            </h3>

            <p className="mb-8 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Every project is an opportunity to learn something new,
              improve my skills, and become a better developer.
            </p>

            <div className="space-y-6">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
