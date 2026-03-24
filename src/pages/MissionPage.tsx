import { RevealOnScroll } from "../components/RevealOnScroll";

export function MissionPage() {
  return (
    <div className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-12">
        <RevealOnScroll>
          <h1 className="font-serif-display text-4xl font-semibold text-brand-forest md:text-5xl">
            Mission
          </h1>
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            For Her Honor exists to strengthen the arc from survival to
            leadership—so every woman can name her worth, steward her story, and
            pass down a definition of honor that includes her.
          </p>
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            We build cultures of trust rooted in confidence, resilience, and
            integrity—not as abstract virtues, but as practiced skills backed by
            community accountability.
          </p>
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            Our work is invitation, not intrusion: dignified spaces, rigorous
            program design, and long-term relationships that outlast any single
            cohort.
          </p>
        </RevealOnScroll>
      </div>
    </div>
  );
}
