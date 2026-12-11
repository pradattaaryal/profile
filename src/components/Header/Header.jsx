import { useEffect, useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import { Link } from "react-scroll";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../theme/ThemeContext";

const NAV_ITEMS = ["Home", "Experiences", "Projects", "Skill", "Contact"];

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

  const linkClass =
    "font-sans text-base font-medium capitalize text-ink transition-colors hover:text-subtle md:text-[0.95rem]";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-soft bg-[var(--header-bg)] pt-[env(safe-area-inset-top)] backdrop-blur-lg">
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

        <nav className="hidden items-center gap-6 md:flex lg:gap-8" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item}
              spy
              smooth
              offset={-80}
              duration={500}
              to={item.toLowerCase()}
              className={`${linkClass} cursor-pointer`}
            >
              {item}
            </Link>
          ))}
        </nav>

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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <IoClose size={22} /> : <IoMenu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-line-soft bg-canvas px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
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
  );
};

export default Header;
