import { Link } from "react-router-dom";
import { RevealOnScroll } from "../components/RevealOnScroll";

const programs = [
  {
    slug: "sovereignty-circle",
    title: "Sovereignty Circle",
    summary:
      "Peer-led circles for clarity of voice, boundaries, and self-directed leadership.",
  },
  {
    slug: "honor-fellowship",
    title: "Honor Fellowship",
    summary:
      "Mentorship and cohort learning for women stepping into public and civic life.",
  },
  {
    slug: "resilience-lab",
    title: "Resilience Lab",
    summary:
      "Skills-based workshops on navigating pressure, recovery, and long-term strength.",
  },
  {
    slug: "legacy-pipeline",
    title: "Legacy Pipeline",
    summary:
      "Pathways from program to practice—alumni networks and sustained opportunity.",
  },
] as const;

export function ProgramsPage() {
  return (
    <div className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <RevealOnScroll>
          <h1 className="font-serif-display text-4xl font-semibold text-brand-forest md:text-5xl">
            Programs
          </h1>
        </RevealOnScroll>
        <RevealOnScroll className="mt-4 max-w-2xl" delay={0.06}>
          <p className="text-lg text-brand-forest/80">
            Four integrated strategies—designed to meet women where they are and
            carry them forward with structure, dignity, and measurable impact.
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:gap-10">
          {programs.map((program, i) => (
            <RevealOnScroll key={program.slug} delay={0.05 * i}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-brand-forest/10 bg-white/70 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <div className="h-1 w-full bg-brand-gold" aria-hidden />
                <div className="flex flex-1 flex-col p-8">
                  <h2 className="font-serif-display text-2xl font-semibold text-brand-forest">
                    {program.title}
                  </h2>
                  <p className="mt-3 flex-1 text-brand-forest/75">
                    {program.summary}
                  </p>
                  <Link
                    to="/contact"
                    className="mt-8 inline-flex w-fit items-center rounded-md border-2 border-brand-gold bg-brand-ivory px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-brand-forest transition-colors hover:bg-brand-gold hover:text-brand-ivory"
                  >
                    Learn More
                  </Link>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
