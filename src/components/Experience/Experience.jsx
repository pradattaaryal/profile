import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      company: "Inficare pvt ltd",
      role: "Backend Developer - I",
      location: "Kathmandu",
      startDate: "Nov 2025",
      endDate: "Present",
      isCurrent: true,
      description: "Developed, maintained, and optimized backend .Net fintech applications ",
      techStack: [".Net", "razor", "SQL", "SP"],
    },
    {
      company: "Web Expert Nepal",
      role: "Backend Software Developer",
      location: "Kathmandu",
      startDate: "July 2025",
      endDate: "Nov 2025",
      isCurrent: false,
      description:
        "Developed, maintained, and optimized backend applications with scalable API design and deployment best practices.",
      techStack: [".Net", "Nest", "CI/CD", "Git"],
    },
    {
      company: "Kutumba Tech",
      role: "Full Stack Developer",
      location: "Hetauda",
      startDate: "July 2023",
      endDate: "May 2025",
      isCurrent: false,
      description:
        "Developed an Online Health Care System with CI/CD pipelines and modular frontend/backend structure.",
      techStack: ["React", ".NET", "SQL", "Docker", "TypeScript"],
    },
  ];

  return (
    <section
      id="experiences"
      className="scroll-mt-24 w-full bg-canvas px-4 py-16 text-ink sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-page">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Professional Experience
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base font-normal text-muted sm:text-lg">
            A timeline of my career journey and impactful contributions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col justify-between rounded-3xl border border-line-soft bg-surface p-5 text-ink transition-all duration-500 hover:-translate-y-1 hover:border-inverse hover:bg-inverse hover:text-inverse-ink hover:shadow-lg sm:p-6"
            >
              <div>
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl">{exp.role}</h3>
                    <p className="mt-1 text-sm text-muted group-hover:text-inverse-muted">
                      {exp.company} • {exp.location}
                    </p>
                  </div>

                  {exp.isCurrent && (
                    <span className="shrink-0 rounded-full bg-inverse px-3 py-1 text-xs font-medium uppercase tracking-wide text-inverse-ink transition-colors duration-500 group-hover:bg-canvas group-hover:text-ink">
                      CURRENT
                    </span>
                  )}
                </div>

                <p className="mb-4 text-sm font-normal text-subtle group-hover:text-inverse-muted">
                  {exp.startDate} – {exp.endDate}
                </p>

                <p className="mb-6 text-sm leading-relaxed text-muted group-hover:text-inverse-muted sm:text-base">
                  {exp.description}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-chip-line bg-chip px-3 py-1 font-sans text-xs font-medium text-chip-ink transition-colors duration-500 group-hover:border-inverse-chip-line group-hover:bg-inverse-chip group-hover:text-inverse-chip-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center sm:mt-16"
        >
          <p className="mx-auto max-w-3xl text-sm font-medium text-muted sm:text-base">
            Always exploring new technologies, refining backend architecture, and leading scalable
            systems.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
