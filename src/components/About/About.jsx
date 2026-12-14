import portrait from "./alternateimage.jpeg";
import portraitAlt from "./image.jpg";
import CV from "./CV.pdf";
import { IoDocumentTextOutline, IoLocationOutline } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";
import ProfileCard from "../Card";

const AboutMe = () => {
  const handleGetInTouch = () => {
    window.open("https://mail.google.com/mail/?view=cm&to=pradattaaryal2468@gmail.com");
  };

  return (
    <section
      className="scroll-mt-24 mx-auto w-full max-w-page px-4 pb-6 pt-12 sm:px-6 sm:pb-8 sm:pt-16 lg:px-8 lg:pt-24"
      id="home"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex w-full justify-center">
          <ProfileCard
            name="Pradatta Aryal"
            handle="Pradatta Aryal"
            status="Online"
            contactText="Contact Me"
            avatarUrl={portrait}
            alternateAvatarUrl={portraitAlt}
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => console.log("Contact clicked")}
          />
        </div>

        <div className="flex flex-col justify-center gap-6 sm:gap-8">
          <div>
            <div className="flex items-center gap-2 text-muted">
              <IoLocationOutline className="h-5 w-5 shrink-0" />
              <span>Kathmandu, Nepal</span>
            </div>
            <h1 className="section-title mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl">
              Hi, I&apos;m Pradatta Aryal
            </h1>
            <p className="section-title mt-2 text-lg leading-snug text-ink sm:text-xl lg:text-2xl">
              Full-Stack Developer
            </p>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-muted sm:text-lg">
              Experienced full-stack developer working with NestJS, .NET, Node, React, and
              TypeScript, including clean architecture, CQRS, and MediatR. 4+ years with AWS,
              Docker, and scalable web development.
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] p-4 shadow-[var(--shadow)] sm:p-6">
            <h2 className="text-lg text-accent-ink">Let&apos;s work together!</h2>
            <p className="mt-2 text-sm text-accent-muted sm:text-base">
              I&apos;m always interested in new opportunities and exciting projects.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleGetInTouch}
                className="inline-flex w-full items-center justify-center rounded-xl bg-inverse px-4 py-2.5 text-base font-medium text-inverse-ink shadow-lg transition-opacity hover:opacity-90 sm:w-auto"
              >
                Get In Touch <MdOutlineMailOutline className="ml-2" />
              </button>
              <button
                type="button"
                onClick={() => window.open(CV, "_blank")}
                className="inline-flex w-full items-center justify-center rounded-xl bg-inverse px-4 py-2.5 text-base font-medium text-inverse-ink shadow-lg transition-opacity hover:opacity-90 sm:w-auto"
              >
                Download CV <IoDocumentTextOutline className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
