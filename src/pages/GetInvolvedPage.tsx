import { Link } from "react-router-dom";
import { RevealOnScroll } from "../components/RevealOnScroll";

export function GetInvolvedPage() {
  return (
    <div className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-12">
        <RevealOnScroll>
          <h1 className="font-serif-display text-4xl font-semibold text-brand-forest md:text-5xl">
            Get Involved
          </h1>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            Whether you mentor, sponsor, volunteer, or amplify our mission,
            there is a lane for you. We prioritize relationships that respect
            participants&apos; time and boundaries.
          </p>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            Organizations can explore program partnerships, facilitators can
            inquire about training, and community members can request
            orientation to upcoming cohorts.
          </p>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg text-brand-forest/85">
            <Link
              to="/contact"
              className="font-semibold text-brand-gold underline decoration-brand-gold/50 underline-offset-4 hover:decoration-brand-gold"
            >
              Reach out through Contact
            </Link>{" "}
            to start a conversation—we respond with care.
          </p>
        </RevealOnScroll>
      </div>
    </div>
  );
}
