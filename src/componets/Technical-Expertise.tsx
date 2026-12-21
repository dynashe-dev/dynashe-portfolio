
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Wrench,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Engineering",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    title: "Backend Engineering",
    description: "Developing application logic and backend services.",
    icon: Database,
    skills: [
      "Node.js",
      "NestJS",
      "REST APIs",
      "Prisma",
      "PostgreSQL",
    ],
  },
  {
    number: "03",
    title: "Development Tools",
    description: "Tools supporting development and collaboration.",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Git Bash",
    ],
  },
  {
    number: "04",
    title: "Engineering Practices",
    description: "Approaches used to structure and build software.",
    icon: Layers3,
    skills: [
      "API Integration",
      "Database Design",
      "Responsive Development",
      "Component Architecture",
      "CRUD Operations",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 bg-[#080808] px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-emerald-400">
            WHAT I WORK WITH / 02
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Technical
              <span className="block text-gray-500">
                expertise.
              </span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-gray-400">
              A collection of technologies and engineering
              practices I use and continue developing as I build
              modern software solutions.
            </p>
          </div>
        </motion.div>

        {/* Expertise grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-7 transition-all duration-300 hover:border-emerald-400/30 hover:bg-[#101510] sm:p-9"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/5 text-emerald-400">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs tracking-widest text-gray-600">
                    {group.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {group.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-gray-300 transition-colors hover:border-emerald-400/30 hover:text-emerald-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-5">
                  <span className="text-[10px] tracking-[0.2em] text-gray-600">
                    DYNASHE / ENGINEERING
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="text-gray-600 transition-colors group-hover:text-emerald-400"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-base leading-8 text-gray-400">
            Technology keeps evolving. My focus is on strengthening
            my fundamentals, understanding systems and applying the
            right tools to solve real-world problems.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;
