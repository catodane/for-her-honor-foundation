import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-forest/10 bg-brand-ivory/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <div>
          <p className="font-serif-display text-base font-semibold text-brand-forest">
            For Her Honor Foundation
          </p>
          <p className="mt-1 max-w-sm text-sm text-brand-forest/70">
            Cultivating confidence, resilience, and honor in every generation.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-forest/80">
          <Link
            to="/programs"
            className="hover:text-brand-gold transition-colors"
          >
            Programs
          </Link>
          <Link
            to="/get-involved"
            className="hover:text-brand-gold transition-colors"
          >
            Get Involved
          </Link>
          <Link to="/contact" className="hover:text-brand-gold transition-colors">
            Contact
          </Link>
        </div>
      </div>
      <div className="border-t border-brand-forest/5 py-4 text-center text-xs text-brand-forest/50">
        © {new Date().getFullYear()} For Her Honor. All rights reserved.
      </div>
    </footer>
  );
}
