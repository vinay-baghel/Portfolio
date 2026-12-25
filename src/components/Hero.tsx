
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[760px] w-full items-center overflow-hidden bg-white px-5 pb-16 pt-32 transition-colors duration-300 dark:bg-[#08080c] sm:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-purple-400/20 blur-[140px] dark:bg-purple-700/20" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[400px] w-[400px] rounded-full bg-violet-400/20 blur-[140px] dark:bg-violet-700/20" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full min-w-0"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-4 py-2 dark:border-white/10 dark:bg-white/[0.04]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Available for opportunities
            </span>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
            Building{" "}
            <span className="bg-gradient-to-r from-purple-500 via-violet-500 to-purple-700 bg-clip-text text-transparent">
              Digital
            </span>
            <br />
            Experiences
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-purple-600 dark:text-purple-400 sm:text-3xl">
            Full-Stack Developer
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 dark:text-gray-400">
            I build modern, scalable and user-friendly web applications
            using React, Node.js and modern technologies.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-full bg-gray-900 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-purple-600 dark:bg-white dark:text-black dark:hover:bg-purple-500 dark:hover:text-white"
            >
              View Projects
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <a
              href="/resume.pdf.pdf"
              download
              className="inline-flex items-center gap-3 rounded-full border border-purple-500/60 px-7 py-4 text-sm font-semibold text-purple-700 transition hover:-translate-y-1 hover:bg-purple-500/10 dark:text-white"
            >
              Download Resume
              <Download size={17} />
            </a>
          </div>
        </motion.div>

        {/* Orbital Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto flex h-[340px] w-full max-w-[440px] items-center justify-center sm:h-[430px]"
        >
          <div className="absolute h-64 w-64 rounded-full bg-purple-400/30 blur-[100px] dark:bg-purple-600/30" />

          <div className="relative h-44 w-44 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e9d5ff,#a855f7_35%,#581c87_65%,#09030f_100%)] shadow-[0_0_70px_rgba(147,51,234,0.3),inset_-15px_-15px_35px_rgba(0,0,0,0.5)] sm:h-56 sm:w-56" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute h-40 w-[300px] rounded-[50%] border-2 border-purple-500/70 shadow-[0_0_25px_rgba(168,85,247,0.35)] sm:h-48 sm:w-[400px]"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute h-40 w-[300px] rotate-45 rounded-[50%] border border-violet-500/60 dark:border-violet-400/60 sm:h-48 sm:w-[400px]"
          />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/40 bg-white/90 text-3xl font-bold text-purple-600 shadow-[0_0_35px_rgba(168,85,247,0.2)] dark:bg-[#171020]/90 dark:text-purple-400 sm:right-0"
          >
            {"</>"}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
