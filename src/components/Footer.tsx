
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50 px-5 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#08080c] sm:px-8">
      <div className="mx-auto w-full max-w-5xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-3 md:gap-8">

          {/* Branding */}
          <div>
            <Link
              to="/"
              className="inline-block text-3xl font-black tracking-tight text-gray-900 dark:text-white"
            >
              VB<span className="text-purple-600 dark:text-purple-400">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-600 dark:text-gray-400">
              Full Stack Developer passionate about building modern,
              responsive and meaningful digital experiences.
            </p>

            <p className="mt-5 text-xs font-medium tracking-wide text-purple-600 dark:text-purple-400">
              BUILDING. LEARNING. GROWING.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-gray-900 dark:text-white">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="w-fit text-sm text-gray-500 transition hover:translate-x-1 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-gray-900 dark:text-white">
              Connect With Me
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Let's connect and explore opportunities to build something great.
            </p>

            <div className="flex gap-3">
              <a
                href="https://github.com/vinay-baghel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition hover:border-purple-500/40 hover:bg-purple-50 hover:text-purple-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://linkedin.com/in/vinay-baghel-b2859436a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition hover:border-purple-500/40 hover:bg-purple-50 hover:text-purple-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
              >
                <FaLinkedin size={19} />
              </a>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-purple-600 transition hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
            >
              Let's Talk <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 py-6 dark:border-white/[0.08] sm:flex-row">

          <p className="text-center text-xs text-gray-500 sm:text-left">
            © {new Date().getFullYear()} Vinay Baghel. All rights reserved.
          </p>

          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-xs font-medium text-gray-500 transition hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400"
          >
            Back to Home
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 transition group-hover:border-purple-500/40 group-hover:bg-purple-50 dark:border-white/10 dark:group-hover:bg-purple-500/10">
              <ArrowUp size={14} />
            </span>
          </Link>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
