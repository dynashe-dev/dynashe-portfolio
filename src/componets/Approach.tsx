
import { motion } from "framer-motion";
import {
  Search,
  Layers3,
  Code2,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Understand",
    subtitle: "Start with the problem.",
    description:
      "Explore the requirements, identify the problem and understand the people who will use the solution.",
    icon: Search,
  },
  {
    number: "02",
    title: "Architect",
    subtitle: "Plan before building.",
    description:
      "Structure the application, consider the data flow and choose technologies that support the project requirements.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Engineer",
    subtitle: "Turn ideas into code.",
    description:
      "Build functional interfaces, implement application logic and connect the different parts of the system.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Refine",
    subtitle: "Improve the experience.",
    description:
      "Test functionality, identify issues and improve usability, maintainability and reliability.",
    icon: ShieldCheck,
  },
];

function Approach() {
  return (
    <section
      id="approach"
      className="border-t border-white/5 bg-[#080808] px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-emerald-400">
            HOW I WORK / 04
          </p>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              My engineering
              <span className="block text-gray-500">
                approach.
              </span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-gray-400">
              A thoughtful approach to building software,
              combining problem-solving, structured development
              and continuous improvement.
            </p>
          </div>
        </motion.div>

        {/* Process stages */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, index) => {
            const Icon = stage.icon;

            return (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative rounded-2xl border border-white/10 bg-[#0d0d0d] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-[#101510]"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-sm tracking-widest text-gray-600">
                    {stage.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/5 text-emerald-400">
                    <Icon size={21} />
                  </div>
                </div>

                <p className="mb-3 text-xs font-medium text-emerald-400">
                  {stage.subtitle}
                </p>

                <h3 className="text-2xl font-semibold text-white">
                  {stage.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                  {stage.description}
                </p>

                <div className="mt-9 border-t border-white/5 pt-5">
                  <span className="text-[10px] tracking-[0.2em] text-gray-600">
                    DYNASHE / PROCESS
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col justify-between gap-6 rounded-2xl border border-emerald-400/15 bg-emerald-400/3 p-8 sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <p className="mb-3 text-xs tracking-[0.2em] text-emerald-400">
              THE DYNASHE MINDSET
            </p>

            <h3 className="max-w-2xl text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
              Good engineering is not just about making things work.
              It's about making them work well.
            </h3>
          </div>

          <a
            href="#contact"
            className="flex w-fit shrink-0 items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Start a conversation
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Approach;
