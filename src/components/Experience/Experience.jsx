import { motion } from "framer-motion";
import { scroller } from "react-scroll";

const serif = { fontFamily: '"Times New Roman", Times, serif' };

const experiences = [
  {
    chapter: "01",
    year: "2022",
    span: "– 2025",
    kicker: "Healthcare, logistics, and fintech",
    role: "Full Stack Software Developer",
    company: "Kutumba",
    location: "",
    summary:
      "Delivered healthcare, logistics, and fintech products with payments (Stripe, Khalti, eSewa), SignalR and RabbitMQ notifications, Redis caching, and package subscriptions.",
    points: [
      "Healthcare, logistics, and fintech products.",
      "Payments with Stripe, Khalti, and eSewa.",
      "SignalR and RabbitMQ notifications, Redis caching, and package subscriptions.",
    ],
    techStack: [".NET", "React", "SignalR", "RabbitMQ", "Redis"],
  },
  {
    chapter: "02",
    year: "2025",
    span: "– 2026",
    kicker: "Services, clients, and queues",
    role: "Associate Backend",
    company: "Web Expert Nepal",
    location: "",
    summary:
      "Built backends with NestJS, WordPress, and Strapi, plus React and React Native clients. Added Redis caching, Bull queues, and staging deploys with the team.",
    points: [
      "Backends with NestJS, WordPress, and Strapi.",
      "React and React Native clients.",
      "Redis caching, Bull queues, and staging deploys.",
    ],
    techStack: ["NestJS", "WordPress", "Strapi", "React", "Redis"],
  },
  {
    chapter: "03",
    year: "2026",
    span: "& onwards",
    kicker: "Workforce, pipelines, and export",
    role: "Backend / Full-Stack Developer",
    company: "Life Crayon Style",
    location: "Japan, Remote",
    summary:
      "Shipped Kenwa Hub for construction workforce management, a FastAPI pipeline processing 267,000+ store records, and DIAMONDFIX Studio for diamond-bead image export.",
    points: [
      "Kenwa Hub for construction workforce management.",
      "A FastAPI pipeline processing 267,000+ store records.",
      "DIAMONDFIX Studio for diamond-bead image export.",
    ],
    techStack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "React", "Expo", "FastAPI"],
  },
];

export default function Experience() {
  return (
    <section
      id="experiences"
      className="scroll-mt-24 w-full bg-canvas px-4 pb-4 pt-16 text-ink sm:px-6 sm:pb-4 sm:pt-20 lg:px-8 lg:pb-6 lg:pt-24"
    >
      <div className="mx-auto max-w-page">
        <h2 className="section-title mb-8 text-center text-3xl text-ink sm:mb-10 sm:text-4xl lg:text-5xl">
          Experience
        </h2>

        <div className="border-t border-line">
          {experiences.map((exp, index) => {
            return (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="grid gap-[2.3rem] border-b border-line py-[20px] md:grid-cols-[12rem_minmax(0,1fr)] md:gap-0 lg:grid-cols-[14rem_minmax(0,1fr)]"
              >
                <div className="flex items-end justify-between gap-6 md:block md:pe-[2.3rem]">
                  <div>
                    <p className="text-sm italic text-muted" style={serif}>
                      Chapter {exp.chapter}
                    </p>
                    <p className="mt-3 text-[1.5rem] leading-none tracking-tight text-ink sm:text-[1.875rem] lg:text-[2.25rem]" style={serif}>
                      {exp.year}
                    </p>
                  </div>
                  <p className="text-sm italic text-muted md:mt-4" style={serif}>
                    {exp.span}
                  </p>
                </div>

                <div className="md:border-l md:border-line md:ps-[2.875rem] lg:ps-[4.025rem]">
                  <p className="text-sm italic text-muted" style={serif}>
                    {exp.kicker}
                  </p>
                  <h3
                    className="mt-3 text-[0.9375rem] font-normal leading-tight tracking-tight text-ink sm:text-[1.125rem] lg:text-[1.5rem]"
                    style={serif}
                  >
                    {exp.role}
                  </h3>
                  <p className="mt-4 text-sm text-ink sm:text-base">
                    <span className="font-semibold">{exp.company}</span>
                    {exp.location ? <span className="text-muted"> · {exp.location}</span> : null}
                  </p>

                  <p className="mt-6 text-base font-normal leading-relaxed text-ink sm:text-lg">
                    {exp.summary}
                  </p>

                  <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border-2 border-line px-3 py-1 font-sans text-xs font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="px-2 pb-12 pt-20 text-center sm:pb-14 sm:pt-24">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-muted">
            Still curious. Still becoming.
          </p>
          <p
            className="mx-auto mt-8 max-w-4xl text-4xl italic leading-tight text-ink sm:text-6xl lg:text-7xl"
            style={serif}
          >
            The next chapter
            <br />
            is unwritten.
          </p>
          <button
            type="button"
            onClick={() => scroller.scrollTo("home", { smooth: true, duration: 500, offset: -24 })}
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-ink"
          >
            Back to the beginning
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 12L12 4M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
