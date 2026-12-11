const Skill = () => {
  const studentData = {
    skills: [
      {
        Backend: ".Net, Node, Django, Nest js",
        Frontend: "React, Tailwind, TS, Next JS",
        deploy: "Git, Gitlab, Genkins, Docker, AWS",
      },
    ],
    interests: ["Devops", "Backend Development", "System Architecture"],
  };

  return (
    <section
      className="scroll-mt-24 mx-auto flex w-full max-w-page flex-col items-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      id="skill"
    >
      <div className="text-center">
        <h2 className="text-3xl text-ink sm:text-4xl lg:text-5xl">Skills</h2>
        <p className="mt-2 text-base font-normal text-muted sm:text-lg">My technical level</p>
      </div>

      <div className="mt-6 w-full max-w-3xl rounded-xl border-2 border-line bg-surface p-4 shadow-[var(--shadow)] sm:p-6 lg:p-10">
        <pre className="overflow-x-auto whitespace-pre-wrap break-words text-left font-mono text-xs font-normal leading-relaxed text-ink sm:text-sm md:text-base">
          {JSON.stringify(studentData, null, 2)}
        </pre>
      </div>
    </section>
  );
};

export default Skill;
