
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Terminal,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-10"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-emerald-900/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

        {/* Hero content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            <span className="text-xs font-medium tracking-wide text-emerald-400">
              SOFTWARE DEVELOPER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-4xl text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Engineering
            <span className="block text-gray-500">
              ideas into
            </span>
            <span className="text-emerald-400">
              digital reality.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-xl text-base leading-8 text-gray-400 sm:text-lg"
          >
            I'm DYNASHE, a software developer focused on building
            modern web applications, scalable backend systems and
            purposeful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-full bg-emerald-400 px-7 py-4 text-sm font-semibold text-black transition-all hover:bg-emerald-300"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 px-7 py-4 text-sm font-medium text-white transition-all hover:border-emerald-400/50 hover:text-emerald-400"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-6">
            <a
              href="https://github.com/dynashe-dev"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-white"
            >
              <Code2 size={18} />
              GitHub
            </a>

            <span className="h-1 w-1 rounded-full bg-gray-700" />

            <span className="text-sm text-gray-500">
              Full-Stack Development
            </span>
          </div>
        </div>

        {/* Developer identity panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="rounded-2xl border border-white/10 bg-[#101010] p-6 shadow-2xl sm:p-8">

            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                  <Code2 size={23} />
                </div>

                <div>
                  <p className="font-semibold text-white">DYNASHE</p>
                  <p className="text-xs text-gray-500">
                    Developer Profile
                  </p>
                </div>
              </div>

              <Terminal size={20} className="text-emerald-400" />
            </div>

            <div className="py-8">
              <p className="mb-3 text-xs tracking-[0.2em] text-gray-500">
                CORE FOCUS
              </p>

              <h3 className="text-2xl font-semibold leading-snug text-white">
                Building with
                <span className="text-emerald-400"> purpose.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Combining frontend experiences with backend
                engineering to create functional and maintainable
                software solutions.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Frontend</span>
                <span className="text-gray-300">React / TypeScript</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Backend</span>
                <span className="text-gray-300">NestJS / Node.js</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Database</span>
                <span className="text-gray-300">PostgreSQL</span>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between rounded-xl bg-white/3 p-4">
              <span className="text-xs text-gray-500">
                ENGINEERED FOR PERFORMANCE
              </span>
              <span className="text-xs font-bold tracking-widest text-emerald-400">
                D.
              </span>
            </div>
          </div>

          <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border border-emerald-400/10" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-600 transition-colors hover:text-emerald-400 sm:flex"
      >
        <span className="text-[10px] tracking-[0.25em]">
          SCROLL TO EXPLORE
        </span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;
