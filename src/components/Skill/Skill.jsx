import { FaAws, FaDocker, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiDotnet,
  SiFastapi,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "NestJS", Icon: SiNestjs, color: "#E0234E" },
  { name: ".NET", Icon: SiDotnet, color: "#512BD4" },
  { name: "Node.js", Icon: FaNodeJs, color: "#339933" },
  { name: "React", Icon: FaReact, color: "#61DAFB" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Next.js", Icon: SiNextdotjs, color: "var(--fg)" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "Prisma", Icon: SiPrisma, color: "var(--fg)" },
  { name: "Redis", Icon: SiRedis, color: "#DC382D" },
  { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { name: "Python", Icon: FaPython, color: "#3776AB" },
  { name: "Docker", Icon: FaDocker, color: "#2496ED" },
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
];

const Skill = () => {
  return (
    <section
      className="scroll-mt-24 mx-auto w-full max-w-page px-4 pb-16 pt-[calc(5vh+0.5rem)] sm:px-6 sm:pb-20 sm:pt-[calc(5vh+1rem)] lg:px-8 lg:pb-24"
      id="skill"
    >
      <div className="text-center">
        <h2 className="section-title text-3xl text-ink sm:text-4xl lg:text-5xl">Experties</h2>
      </div>

      <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 min-[420px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-7">
        {skills.map((item) => {
          const Icon = item.Icon;
          return (
            <li
              key={item.name}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-line bg-surface px-2 py-4 text-center"
            >
              <Icon className="text-4xl sm:text-5xl" style={{ color: item.color }} aria-hidden="true" />
              <span className="text-xs font-medium text-ink sm:text-sm">{item.name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Skill;
