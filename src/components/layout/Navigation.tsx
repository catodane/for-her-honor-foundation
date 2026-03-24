import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/mission", label: "Mission" },
  { to: "/programs", label: "Programs" },
  { to: "/impact", label: "Impact" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/contact", label: "Contact" },
] as const;

const linkClass =
  "text-sm font-medium tracking-wide transition-colors duration-200 text-brand-forest/90 hover:text-brand-gold";

const activeLink = ({ isActive }: { isActive: boolean }) =>
  `${linkClass} ${isActive ? "text-brand-gold" : ""}`;

export function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-forest/10">
      <div
        className="supports-[backdrop-filter]:bg-brand-ivory/55 bg-brand-ivory/85 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_0_rgba(45,79,54,0.06)]"
        style={{ WebkitBackdropFilter: "blur(16px) saturate(140%)" }}
      >
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-4"
          aria-label="Primary"
        >
          <NavLink
            to="/"
            className="font-serif-display text-lg font-semibold tracking-tight text-brand-forest md:text-xl"
            onClick={() => setOpen(false)}
          >
            For Her Honor
          </NavLink>

          <ul className="hidden items-center gap-6 md:flex">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={activeLink}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-brand-forest/15 bg-brand-ivory/40 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-0.5 w-5 origin-center rounded-full bg-brand-forest transition-transform duration-200 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-brand-forest transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 origin-center rounded-full bg-brand-forest transition-transform duration-200 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-x-0 top-[57px] bottom-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-brand-forest/40"
              aria-label="Close menu overlay"
              onClick={() => setOpen(false)}
            />
            <motion.ul
              className="relative ml-auto flex h-[calc(100dvh-57px)] w-full max-w-sm flex-col gap-1 border-l border-brand-forest/10 bg-brand-ivory/95 p-6 pt-8 shadow-xl backdrop-blur-md"
              style={{ WebkitBackdropFilter: "blur(12px)" }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
            >
              {navItems.map(({ to, label }, i) => (
                <motion.li
                  key={to}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-3 text-base font-medium ${
                        isActive
                          ? "bg-brand-forest text-brand-ivory"
                          : "text-brand-forest hover:bg-brand-forest/5"
                      }`
                    }
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
