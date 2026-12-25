
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiGit,
  SiGithub,
} from "react-icons/si";
import type { IconType } from "react-icons";

const categories: {
  title: string;
  technologies: { name: string; icon: IconType }[];
}[] = [
  {
    title: "Frontend",
    technologies: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React.js", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Tools & Languages",
    technologies: [
      { name: "Python", icon: SiPython },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },
];

const TechStack = () => {
  return (
    <section
      id="skills"
      className="w-full bg-white px-5 py-20 transition-colors duration-300 dark:bg-[#08080c] sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-purple-600 dark:text-purple-400">
            My Expertise
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            My Tech <span className="text-purple-600 dark:text-purple-400">Stack</span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500 dark:text-gray-400">
            Technologies and tools I use to build modern applications.
          </p>
        </div>

        {/* Compact Categories */}
        <div className="mx-auto max-w-4xl space-y-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="grid grid-cols-1 gap-3 border-b border-gray-200 pb-6 last:border-0 dark:border-white/10 sm:grid-cols-[150px_1fr] sm:gap-6"
            >
              <h3 className="pt-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {category.technologies.map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <motion.div
                      key={technology.name}
                      whileHover={{ y: -3 }}
                      className="group flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 transition-colors hover:border-purple-400/50 hover:bg-purple-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-purple-500/40 dark:hover:bg-purple-500/[0.06]"
                    >
                      <Icon
                        size={16}
                        className="text-gray-500 transition-colors group-hover:text-purple-600 dark:text-gray-400 dark:group-hover:text-purple-400"
                      />

                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {technology.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStack;
