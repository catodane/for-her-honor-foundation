import { RevealOnScroll } from "../components/RevealOnScroll";

export function ImpactPage() {
  return (
    <div className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-12">
        <RevealOnScroll>
          <h1 className="font-serif-display text-4xl font-semibold text-brand-forest md:text-5xl">
            Impact
          </h1>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            We measure what matters: sustained participation, leadership
            transitions, and the qualitative shift in how women describe
            themselves and their communities.
          </p>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            Impact is tracked through cohort feedback, alumni engagement, and
            partner outcomes—always with privacy and dignity at the center of
            how stories are shared.
          </p>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            This page will grow as we publish aggregate results and partner
            narratives. If you represent an institution, we welcome aligned
            evaluation frameworks.
          </p>
        </RevealOnScroll>
      </div>
    </div>
  );
}
