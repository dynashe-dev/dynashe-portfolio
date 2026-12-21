
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "DYNASHE-BOOK",
    category: "FULL-STACK APPLICATION",
    status: "COMPLETED",
    description:
      "A full-stack book management application built to demonstrate frontend and backend integration, structured data management and CRUD functionality.",
    focus: [
      "Full-stack development",
      "API integration",
      "Database management",
      "CRUD operations",
    ],
    technologies: [
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
    ],
    icon: BookOpen,
    featured: true,
    github: "https://github.com/dynashe-dev/dynashe-book",
  },
  {
    number: "02",
    name: "UniNEST",
    category: "PROPTECH / WEB APPLICATION",
    status: "IN DEVELOPMENT",
    description:
      "A student accommodation platform concept designed to connect university students with landlords and simplify the search for suitable student housing.",
    focus: [
      "Accommodation discovery",
      "Student and landlord experiences",
      "Role-based access",
      "Property management",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "PostgreSQL",
    ],
    icon: Building2,
    featured: false,
    github: null,
  },
  {
    number: "03",
    name: "DYNASHE E-LEARNING",
    category: "EDTECH / WEB APPLICATION",
    status: "IN DEVELOPMENT",
    description:
      "An e-learning platform being developed to support digital learning through course management and dedicated student, instructor and administrator experiences.",
    focus: [
      "Course management",
      "Role-based dashboards",
      "Learning experiences",
      "Assignment management",
    ],
    technologies: [
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
    ],
    icon: GraduationCap,
    featured: false,
    github: null,
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 bg-[#0b0b0b] px-6 py-28 lg:px-10 lg:py-36"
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
            SELECTED WORK / 03
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ideas into
            <span className="block text-gray-500">
              applications.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400">
            A selection of projects demonstrating my approach to
            software development, problem-solving and building
            practical digital solutions.
          </p>
        </motion.div>

        {/* Featured completed project */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#101510]"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

            {/* Visual panel */}
            <div className="relative flex min-h-75 items-center justify-center overflow-hidden bg-[#0c160f] p-8 sm:min-h-100">
              <div className="absolute h-64 w-64 rounded-full bg-emerald-500/10 blur-[90px]" />

              <div className="relative w-full max-w-sm rounded-2xl border border-emerald-400/20 bg-[#101b13] p-6 shadow-2xl">
                <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                      <BookOpen size={22} />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Book Hub
                      </p>
                      <p className="text-xs text-gray-500">
                        DYNASHE-BOOK
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-emerald-400">
                    ● Completed
                  </span>
                </div>

                <div className="space-y-3">
                  {["Book Management", "Add New Book", "Manage Library"].map(
                    (item, index) => (
                      <div
                        key={item}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/3 p-4"
                      >
                        <span className="text-sm text-gray-300">
                          {item}
                        </span>
                        <span className="text-xs text-emerald-400">
                          0{index + 1}
                        </span>
                      </div>
                    )
                  )}
                </div>

                <div className="mt-6 rounded-xl bg-emerald-400/10 p-4">
                  <p className="text-xs tracking-widest text-emerald-400">
                    ENGINEERED FOR PERFORMANCE
                  </p>
                </div>
              </div>

              <span className="absolute bottom-6 left-6 text-[10px] tracking-[0.25em] text-gray-600">
                FEATURED PROJECT / 001
              </span>
            </div>

            {/* Project information */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-emerald-400/10 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-emerald-400">
                  {projects[0].status}
                </span>
                <span className="text-xs tracking-widest text-gray-500">
                  {projects[0].category}
                </span>
              </div>

              <p className="mb-3 text-xs tracking-widest text-gray-600">
                {projects[0].number} / FEATURED WORK
              </p>

              <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {projects[0].name}
              </h3>

              <p className="mt-6 text-sm leading-8 text-gray-400">
                {projects[0].description}
              </p>

              <div className="mt-8">
                <p className="mb-4 text-xs tracking-widest text-gray-500">
                  ENGINEERING FOCUS
                </p>

                <div className="flex flex-wrap gap-2">
                  {projects[0].focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="mb-4 text-xs tracking-widest text-gray-500">
                  TECHNOLOGIES
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {projects[0].technologies.map((tech) => (
                    <span key={tech} className="text-xs text-emerald-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={projects[0].github ?? undefined}
                target="_blank"
                rel="noreferrer"
                className="mt-10 flex w-fit items-center gap-3 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-emerald-300"
              >
                <ExternalLink size={17} />
                View Repository
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Development projects */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {projects.slice(1).map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-white/10 bg-[#101010] p-7 transition-all duration-300 hover:border-emerald-400/30 sm:p-9"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-emerald-400">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-[10px] tracking-widest text-amber-400">
                    {project.status}
                  </span>
                </div>

                <p className="text-[10px] tracking-[0.2em] text-gray-600">
                  {project.number} / {project.category}
                </p>

                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {project.name}
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-7">
                  <p className="mb-3 text-[10px] tracking-widest text-gray-500">
                    DEVELOPMENT FOCUS
                  </p>

                  <ul className="space-y-2">
                    {project.focus.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-xs text-gray-400"
                      >
                        <span className="h-1 w-1 rounded-full bg-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/5 pt-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/4 px-2.5 py-1.5 text-[10px] text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* GitHub link */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-7 text-gray-500">
            Every project represents an opportunity to learn,
            experiment and build better software.
          </p>

          <a
            href="https://github.com/dynashe-dev"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Explore GitHub
            <ExternalLink size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
