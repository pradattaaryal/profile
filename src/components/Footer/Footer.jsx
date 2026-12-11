import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { href: "https://www.facebook.com/pradatta.aryal.94", label: "Facebook", Icon: FaFacebook },
  { href: "https://www.instagram.com/pradatta_aryal/", label: "Instagram", Icon: FaInstagram },
  { href: "https://www.linkedin.com/in/pradatta-aryal/", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://github.com/pradattaaryal?tab=repositories", label: "GitHub", Icon: FaGithub },
];

const Footer = () => {
  return (
    <footer id="contact" className="scroll-mt-24 mt-auto w-full border-t-2 border-line bg-canvas">
      <div className="mx-auto flex w-full max-w-page flex-col items-center px-4 py-10 text-center sm:px-6 sm:py-14">
        <h2 className="text-2xl text-ink sm:text-3xl lg:text-5xl">
          Pradatta Aryal
        </h2>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-xl text-ink transition-colors hover:bg-inverse hover:text-inverse-ink sm:text-2xl"
            >
              <Icon />
            </a>
          ))}
        </div>

        <p className="mt-8 text-xs font-normal text-muted sm:text-sm">
          ©copyright expire 2025. all rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
