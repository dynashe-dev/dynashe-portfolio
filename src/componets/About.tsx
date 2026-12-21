
import { motion } from "framer-motion";
import {
  Code2,
  Lightbulb,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const principles = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Problem First",
    description:
      "Understanding the problem before choosing the technology. Good software starts with a clear purpose.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Thoughtful Engineering",
    description:
      "Writing clean, maintainable code and building solutions with structure, usability and performance in mind.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "Exploring new technologies, improving engineering skills and turning ideas into practical software.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/5 bg-[#0b0b0b] px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-emerald-400">
            GET TO KNOW ME / 01
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Beyond the code.
            <span className="block text-gray-500">
              Driven by purpose.
            </span>
          </h2>
        </motion.div>

        {/* Introduction */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-24">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl leading-relaxed text-gray-200 sm:text-2xl">
              I'm a software developer passionate about building
              digital solutions that solve real problems and create
              meaningful experiences.
            </p>

            <p className="mt-7 text-base leading-8 text-gray-400">
              My interests span frontend development, backend
              engineering and database-driven applications. I enjoy
              understanding how different parts of a system work
              together, from the user interface to the underlying
              architecture.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-400">
              I believe good software is more than code that works.
              It should be purposeful, maintainable and designed
              around the people who use it.
            </p>

            <a
              href="#projects"
              className="group mt-9 inline-flex items-center gap-3 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
            >
              Explore what I'm building
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Engineering principles */}
          <div className="space-y-4">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group rounded-2xl border border-white/10 bg-white/2 p-6 transition-all duration-300 hover:border-emerald-400/30 hover:bg-emerald-400/3 sm:p-7"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/5 text-emerald-400 transition-colors group-hover:bg-emerald-400/10">
                      <Icon size={22} />
                    </div>

                    <div className="flex-1">
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>

                        <span className="text-xs tracking-widest text-gray-600">
                          {item.number}
                        </span>
                      </div>

                      <p className="text-sm leading-7 text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Direction statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 border-t border-white/10 pt-10"
        >
          <p className="mb-4 text-xs tracking-[0.25em] text-gray-500">
            THE BIGGER PICTURE
          </p>

          <p className="max-w-4xl text-2xl font-medium leading-relaxed text-white sm:text-3xl">
            Building more than applications.
            <span className="text-emerald-400">
              {" "}Working towards technology that makes a difference.
            </span>
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500">
            My long-term vision is to grow DYNASHE into a software
            company focused on developing useful digital products
            and technology-driven solutions.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
