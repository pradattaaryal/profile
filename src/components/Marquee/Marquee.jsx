import Marquee from "react-fast-marquee";
import { FaReact, FaDocker, FaAws, FaGitAlt, FaLinux, FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiDotnet,
  SiMongodb,
  SiPostgresql,
  SiJenkins,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiNestjs,
  SiRabbitmq,
  SiTrivy,
  SiSonarqube,
} from "react-icons/si";

const Label = () => {
  const icons = [
    { Icon: FaReact, name: "React" },
    { Icon: FaDocker, name: "Docker" },
    { Icon: FaAws, name: "AWS" },
    { Icon: FaGitAlt, name: "Git" },
    { Icon: FaLinux, name: "Linux" },
    { Icon: FaNodeJs, name: "Node.js" },
    { Icon: FaPython, name: "Python" },
    { Icon: SiDotnet, name: ".NET" },
    { Icon: SiMongodb, name: "MongoDB" },
    { Icon: SiPostgresql, name: "PostgreSQL" },
    { Icon: SiJenkins, name: "Jenkins" },
    { Icon: SiTypescript, name: "TypeScript" },
    { Icon: SiNextdotjs, name: "Next.js" },
    { Icon: SiTailwindcss, name: "Tailwind CSS" },
    { Icon: SiNestjs, name: "NestJS" },
    { Icon: SiRabbitmq, name: "RabbitMQ" },
    { Icon: SiTrivy, name: "Trivy" },
    { Icon: SiSonarqube, name: "SonarQube" },
  ];

  return (
    <section className="w-full overflow-hidden bg-canvas py-6 sm:py-8" aria-label="Technologies">
      <Marquee speed={40} pauseOnHover gradient={false}>
        {[...icons, ...icons].map(({ Icon, name }, index) => (
          <div key={`${name}-${index}`} className="px-2 sm:px-3">
            <div className="flex items-center gap-3 rounded-lg border-2 border-line bg-surface px-4 py-3 transition-shadow duration-300 hover:shadow-[var(--shadow)] sm:px-8 sm:py-4">
              <Icon className="text-3xl text-ink sm:text-5xl" aria-hidden="true" />
              <span className="whitespace-nowrap font-sans text-base font-medium text-ink sm:text-lg">{name}</span>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default Label;
