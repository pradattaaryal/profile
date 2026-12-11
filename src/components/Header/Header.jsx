import { useEffect, useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import { Link, scroller } from "react-scroll";
import { Moon, Sun } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Briefcase01Icon,
  Folder01Icon,
  Home01Icon,
  Mail01Icon,
  Moon01Icon,
  SourceCodeIcon,
  Sun01Icon,
} from "@hugeicons/core-free-icons";
import { useTheme } from "../../theme/ThemeContext";
import Dock from "../Dock/Dock";

const NAV_ITEMS = ["Home", "Experiences", "Projects", "Skill", "Contact"];

const SECTIONS = [
  { id: "home", label: "Home", icon: Home01Icon },
  { id: "experiences", label: "Experiences", icon: Briefcase01Icon },
  { id: "projects", label: "Projects", icon: Folder01Icon },
  { id: "skill", label: "Skill", icon: SourceCodeIcon },
  { id: "contact", label: "Contact", icon: Mail01Icon },
];

const glyph = (icon) => (
  <span className="inline-flex text-current">
    <HugeiconsIcon icon={icon} size="1em" strokeWidth={1.8} />
  </span>
);

const DesktopDock = () => {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = SECTIONS.map((section) => section.id);
    const update = () => {
      const mark = window.scrollY + 140;
      const current = ids
        .map((id) => ({ id, top: document.getElementById(id)?.offsetTop ?? Infinity }))
        .filter((section) => section.top <= mark)
        .sort((a, b) => a.top - b.top)
        .at(-1)?.id;
      setActive(current ?? ids[0]);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const items = [
    ...SECTIONS.map((section) => ({
      icon: glyph(section.icon),
      label: section.label,
      active: active === section.id,
      onClick: () =>
        scroller.scrollTo(section.id, { smooth: true, duration: 500, offset: -24 }),
    })),
    { separator: true },
    {
      icon: glyph(theme === "dark" ? Sun01Icon : Moon01Icon),
      label: theme === "dark" ? "Day" : "Night",
      onClick: toggleTheme,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 hidden h-44 md:block">
      <Dock
        className="pointer-events-auto"
        items={items}
        position="bottom"
        theme={theme === "dark" ? "light" : "dark"}
        baseItemSize={72}
        magnification={102}
        panelHeight={96}
      />
    </div>
  );
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line-soft bg-[var(--header-bg)] pt-[env(safe-area-inset-top)] backdrop-blur-lg md:hidden">
        <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="home"
            spy
            smooth
            offset={-80}
            duration={500}
            className="truncate font-sans text-lg font-semibold capitalize text-ink"
            onClick={() => setOpen(false)}
          >
            Pradatta
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to day theme" : "Switch to night theme"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-inverse hover:text-inverse-ink"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <IoClose size={22} /> : <IoMenu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-line-soft bg-canvas px-4 py-4" aria-label="Mobile">
            <div className="mx-auto grid max-w-page grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item}
                  spy
                  smooth
                  offset={-80}
                  duration={500}
                  to={item.toLowerCase()}
                  className="rounded-xl border border-line-soft px-4 py-3 text-center font-sans text-base font-medium capitalize text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
      <DesktopDock />
    </>
  );
};

export default Header;
