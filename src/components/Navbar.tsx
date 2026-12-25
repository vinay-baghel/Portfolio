
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-purple-400"
        : "text-gray-400 hover:text-purple-400"
    }`;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/[0.07] dark:bg-[#08080c]/85">

      <nav className="mx-auto flex h-[76px] w-full max-w-6xl items-center justify-between px-5 sm:px-8">

        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-black tracking-tight text-gray-900 dark:text-white"
        >
          VB<span className="text-purple-500">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === "/"}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-700 transition hover:border-purple-400 hover:text-purple-500 dark:border-white/10 dark:bg-white/[0.05] dark:text-gray-300 dark:hover:border-purple-400 dark:hover:text-purple-400"
          >
            {theme === "dark" ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>

          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 md:inline-flex"
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-900 dark:text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </nav>

      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-6 dark:border-white/10 dark:bg-[#0c0b12] md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                end={link.href === "/"}
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-purple-600 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Let's Talk
            </Link>

          </div>
        </div>
      )}

    </header>
  );
};

export default Navbar;
