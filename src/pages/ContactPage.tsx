import { RevealOnScroll } from "../components/RevealOnScroll";

export function ContactPage() {
  return (
    <div className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-10">
        <RevealOnScroll>
          <h1 className="font-serif-display text-4xl font-semibold text-brand-forest md:text-5xl">
            Contact
          </h1>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-brand-forest/85">
            For partnerships, media, or general inquiries, use the channel your
            team prefers. A contact form can be wired here when backend or
            third-party mail is ready.
          </p>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="rounded-lg border border-brand-forest/15 bg-white/60 p-8 backdrop-blur-sm">
            <p className="text-sm font-medium uppercase tracking-wider text-brand-forest/60">
              Email
            </p>
            <a
              href="mailto:hello@forherhonor.org"
              className="mt-2 inline-block font-serif-display text-xl text-brand-forest underline decoration-brand-gold decoration-2 underline-offset-4 transition-colors hover:text-brand-gold"
            >
              hello@forherhonor.org
            </a>
            <p className="mt-6 text-sm text-brand-forest/65">
              Replace with your production address when domains and inboxes are
              finalized.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
