import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { RevealOnScroll } from "../components/RevealOnScroll";

const pillars = [
  {
    title: "Confidence",
    body: "The unwavering belief in oneself to pursue purpose and possibility.",
  },
  {
    title: "Resilience",
    body: "Standing tall through adversity to transform challenges into growth.",
  },
  {
    title: "Honor",
    body: "Upholding integrity and respect for oneself and the community.",
  },
] as const;

function PillarCard({
  title,
  body,
  index,
}: {
  title: string;
  body: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="relative flex min-h-[220px] flex-1 flex-col items-center rounded-lg border border-brand-gold/40 bg-white/60 p-8 shadow-sm backdrop-blur-sm"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <span className="font-serif-display text-2xl font-medium tracking-tight text-brand-forest">
        {title}
      </span>
      <p className="mt-3 text-center text-base text-brand-forest/80">{body}</p>
    </motion.div>
  );
}

export function HomePage() {
  return (
    <div>
      <section className="flex flex-col items-center justify-center px-4 pb-20 pt-24 md:pb-28 md:pt-28">
        <RevealOnScroll className="text-center">
          <h1 className="font-serif-display text-4xl font-semibold leading-tight tracking-tight text-brand-forest md:text-6xl md:leading-tight">
            Resilience is a Legacy.
          </h1>
        </RevealOnScroll>
        <RevealOnScroll className="mt-6 text-center" delay={0.08}>
          <p className="max-w-2xl text-lg font-light text-brand-forest/85 md:text-2xl">
            Empowering women to lead with confidence.
          </p>
        </RevealOnScroll>
      </section>

      <section className="px-4 pb-20 md:pb-24">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 md:flex-row md:gap-8">
          {pillars.map((p, i) => (
            <PillarCard key={p.title} {...p} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-brand-forest px-4 py-20 md:py-28">
        <RevealOnScroll className="mx-auto max-w-3xl">
          <blockquote className="border-l-4 border-brand-gold pl-6 font-serif-display text-2xl font-normal italic leading-snug text-brand-ivory md:text-4xl md:leading-snug">
            True honor is not given; it is cultivated through the trials we
            overcome.
          </blockquote>
        </RevealOnScroll>
        <RevealOnScroll className="mx-auto mt-8 max-w-3xl" delay={0.1}>
          <p className="font-serif-display text-base font-light tracking-[0.2em] text-brand-gold md:text-lg">
            — The Honorable Gennet Purcell
          </p>
        </RevealOnScroll>
      </section>
    </div>
  );
}
