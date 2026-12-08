import { useEffect, useState } from "react";
import { Link } from "react-router";
import { navItems } from "../data/site";
import { BrandLockup } from "./BrandLockup";

export function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkColor = "text-taupe/90 hover:text-gold-light";
  const chevronColor = "text-taupe/60 group-hover:text-gold-light";

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-forest/95 backdrop-blur-md shadow-lg shadow-black/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[4.5rem] sm:px-8">
        <Link to="/" aria-label="The Livin Hotels — home" className="shrink-0">
          <BrandLockup variant="taupe" markClassName="h-8 w-8 sm:h-9 sm:w-9" wordmarkClassName="h-7 w-auto sm:h-8" />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-end gap-5 xl:gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <div key={item.label} className="shrink-0">
              {item.children ? (
                <div className="group relative">
                  <button
                    type="button"
                    className={`flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus:outline-none xl:text-xs xl:tracking-[0.18em] ${linkColor}`}
                  >
                    {item.label}
                    <svg
                      className={`h-3 w-3 transition-transform duration-200 group-hover:rotate-180 ${chevronColor}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="pointer-events-none absolute left-0 top-full z-50 w-56 origin-top-left scale-95 pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100">
                    <div className="border border-taupe/15 bg-forest py-2 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-taupe/85 transition-colors hover:bg-forest-deep hover:text-gold-light"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  to={item.href || "/"}
                  className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors xl:text-xs xl:tracking-[0.18em] ${linkColor}`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link
            to="/contact"
            className="shrink-0 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all xl:text-xs xl:tracking-[0.18em] border border-gold-light/70 text-gold-light hover:bg-gold-light hover:text-forest"
          >
            Book a Stay
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-px w-6 bg-taupe transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span
            className={`block h-px w-6 bg-taupe transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-taupe/15 bg-forest px-5 pb-8 pt-4 lg:hidden max-h-[85vh] overflow-y-auto"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.label} className="py-1">
                {item.children ? (
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light/90 mb-1">
                      {item.label}
                    </span>
                    <ul className="pl-4 space-y-1 border-l border-taupe/15 mt-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            to={child.href}
                            onClick={() => setOpen(false)}
                            className="block py-2 font-display text-xl text-taupe/90 transition-colors hover:text-gold-light"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    to={item.href || "/"}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-display text-2xl text-taupe transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-4 border-t border-taupe/10">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-block text-center border border-gold-light px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light"
              >
                Book a Stay
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
