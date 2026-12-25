
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const platforms = [
  {
    name: "GitHub",
    username: "@vinay-baghel",
    description: "Explore my projects and code.",
    href: "https://github.com/vinay-baghel",
    label: "Visit GitHub",
    symbol: "GH",
  },
  {
    name: "LinkedIn",
    username: "Vinay Baghel",
    description: "Connect with me professionally.",
    href: "https://linkedin.com/in/vinay-baghel-b2859436a",
    label: "Connect on LinkedIn",
    symbol: "in",
  },
  {
    name: "Email",
    username: "vinay.baghel0210@gmail.com",
    description: "Feel free to reach out via email.",
    href: "mailto:vinay.baghel0210@gmail.com",
    label: "Send an Email",
    symbol: "@",
  },
];

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="w-full bg-white px-5 py-24 transition-colors duration-300 dark:bg-[#08080c] sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-purple-600 dark:text-purple-400">
            Contact
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Let's Connect{" "}
            <span className="text-purple-600 dark:text-purple-400">
              Together
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            Have an opportunity, project idea, or just want to connect?
            You can find me on these platforms.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
          {platforms.map((platform, index) => (
            <motion.a
              key={platform.name}
              href={platform.href}
              target={platform.name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:bg-purple-50/50 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-purple-500/40 dark:hover:bg-purple-500/[0.05]"
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-lg font-bold text-purple-600 dark:text-purple-400">
                  {platform.symbol}
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-600 dark:text-gray-500 dark:group-hover:text-purple-400"
                />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {platform.name}
              </h3>

              <p className="mt-2 break-all text-sm text-purple-600 dark:text-purple-400">
                {platform.username}
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {platform.description}
              </p>

              <div className="mt-7 border-t border-gray-200 pt-4 dark:border-white/10">
                <span className="text-sm font-medium text-gray-700 transition group-hover:text-purple-600 dark:text-gray-300 dark:group-hover:text-purple-400">
                  {platform.label}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Location */}
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <MapPin size={15} />
          Gwalior, Madhya Pradesh, India
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
