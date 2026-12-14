import { useState } from "react";
import { useTheme } from "../../theme/ThemeContext";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import portrait from "../About/image.jpg";

const EMAIL = "pradattaaryal2468@gmail.com";

const socials = [
  { href: "https://www.facebook.com/pradatta.aryal.94", label: "Facebook", Icon: FaFacebook, color: "#1877F2" },
  { href: "https://www.instagram.com/pradatta_aryal/", label: "Instagram", Icon: FaInstagram, color: "#E4405F" },
  { href: "https://www.linkedin.com/in/pradatta-aryal/", label: "LinkedIn", Icon: FaLinkedin, color: "#0A66C2" },
  { href: "https://github.com/pradattaaryal?tab=repositories", label: "GitHub", Icon: FaGithub, color: "#181717", darkColor: "#f5f5f5" },
];

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
];

const controlClass =
  "w-full rounded-lg border-2 border-line bg-canvas px-3 py-2 text-base font-normal text-ink outline-none transition focus:bg-surface";

function validate(values) {
  if (!values.name.trim() || !values.email.trim() || !values.subject.trim() || !values.message.trim()) {
    return "Please fill in every field.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    return "Enter a valid email address.";
  }
  return "";
}

const Contact = () => {
  const { theme } = useTheme();
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setError("");
    setSent(false);
  };

  const hireMe = () => {
    setValues((current) => ({ ...current, subject: "Hire Me" }));
    setError("");
    setSent(false);
    const focusId = values.name.trim() && values.email.trim() ? "message" : "name";
    window.requestAnimationFrame(() => document.getElementById(focusId)?.focus());
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const message = validate(values);
    if (message) {
      setError(message);
      setSent(false);
      return;
    }

    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
    window.location.href =
      `mailto:${EMAIL}` +
      `?subject=${encodeURIComponent(values.subject.trim())}` +
      `&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-canvas px-4 py-16 text-ink sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto w-full max-w-[72rem]">
        <h2 className="section-title mb-6 text-center text-3xl text-ink sm:mb-8 sm:text-4xl lg:text-5xl">
          Contact Me
        </h2>
        <div className="overflow-hidden rounded-xl border-2 border-line bg-surface">
        <form onSubmit={onSubmit} noValidate>
          <div className="flex flex-col gap-6 px-4 py-4 sm:px-6 md:flex-row md:gap-0">
            <div className="flex w-full flex-col gap-4 md:w-[58%] md:shrink-0 md:border-e-2 md:border-line md:pe-10">
              {fields.map((field) => (
                <label key={field.name} className="flex flex-col gap-1.5 text-left text-sm font-normal text-ink">
                  {field.label}
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={values[field.name]}
                    onChange={onChange}
                    className={controlClass}
                  />
                </label>
              ))}
              <label className="flex flex-col gap-1.5 text-left text-sm font-normal text-ink">
                Message
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={onChange}
                  className={`${controlClass} resize-y`}
                />
              </label>
              {error && (
                <p className="text-sm text-red-500" role="alert">
                  {error}
                </p>
              )}
              {sent && (
                <p className="text-sm text-muted" role="status">
                  Your mail app is opening a message to {EMAIL}.
                </p>
              )}
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-4 md:ps-10">
              <img
                src={portrait}
                alt="Pradatta Aryal"
                className="h-28 w-28 rounded-full object-cover object-[center_18%]"
              />
              <div className="text-center">
                <h3 className="text-base font-medium text-ink">Pradatta Aryal</h3>
                <p className="section-title text-sm font-normal text-muted">Full-Stack Developer</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {socials.map(({ href, label, Icon, color, darkColor }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-line text-xl transition-opacity hover:opacity-80"
                    style={{ color: theme === "dark" && darkColor ? darkColor : color }}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={hireMe}
                className="inline-flex items-center justify-center rounded-lg border-2 border-line bg-inverse px-5 py-2.5 text-sm font-medium text-inverse-ink transition-opacity hover:opacity-90"
              >
                Hire Me
              </button>
              <p className="max-w-[16rem] text-center text-sm font-normal text-muted">
                Open to full-time and contract roles.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t-2 border-line px-4 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-sm font-normal text-muted">I reply from {EMAIL}.</p>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg border-2 border-line bg-inverse px-4 py-2 text-sm font-medium text-inverse-ink transition-opacity hover:opacity-90"
            >
              Send message
            </button>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
