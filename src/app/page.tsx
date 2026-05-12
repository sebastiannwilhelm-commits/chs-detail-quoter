import { InstantQuoteCalculator } from "@/components/InstantQuoteCalculator";
import {
  contactMailtoHref,
  contactTelHref,
} from "@/lib/contact";

export default function Home() {
  return (
    <main className="min-h-dvh">
      <section
        className="relative overflow-hidden bg-ink-950 bg-hero-mesh px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-28"
        aria-labelledby="hero-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, transparent 0%, #0a0a0c 100%), repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(255,255,255,0.02) 1px, rgba(255,255,255,0.02) 2px)",
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-3 font-display text-xs font-medium uppercase tracking-[0.35em] text-champagne-400 sm:text-sm">
            Mobile detailing
          </p>
          <h1
            id="hero-heading"
            className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl sm:leading-[1.08] lg:text-6xl"
          >
            Showroom finish.
            <span className="mt-1 block bg-gradient-to-r from-white via-zinc-200 to-champagne-400/90 bg-clip-text text-transparent">
              Zero driveway hassle.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
            We bring pro-grade equipment, eco-safe products, and obsessive
            attention to your curb. Serving your neighborhood—same-day slots
            when available.
          </p>
          <div className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mx-auto sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <a
              href="#quote"
              className="inline-flex w-full min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-champagne-500 to-champagne-400 px-8 text-sm font-semibold text-ink-950 shadow-lg shadow-champagne-500/20 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-400 sm:w-auto"
            >
              Get instant quote
            </a>
            <a
              href={contactTelHref()}
              className="inline-flex w-full min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 text-sm font-medium text-zinc-200 backdrop-blur transition hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 sm:w-auto"
            >
              Call us · 843-259-3187
            </a>
            <a
              href={contactMailtoHref(
                "Mobile detailing inquiry",
                `Hi Sebastian,\n\nI'd like to reach out about mobile detailing.\n\nThanks!`,
              )}
              className="inline-flex w-full min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 text-sm font-medium text-zinc-200 backdrop-blur transition hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 sm:w-auto"
            >
              Email us
            </a>
          </div>
        </div>
      </section>

      <section
        id="quote"
        className="relative -mt-6 scroll-mt-6 px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8"
        aria-labelledby="quote-heading"
      >
        <div className="mx-auto max-w-lg">
          <div className="mb-6 text-center sm:mb-8">
            <h2
              id="quote-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              Instant quote calculator
            </h2>
            <p className="mt-2 text-sm text-zinc-500 sm:text-base">
              Pick your vehicle and service. Your estimate updates instantly.
            </p>
          </div>
          <InstantQuoteCalculator />
        </div>
      </section>

      <footer className="border-t border-white/5 px-4 py-8 text-center text-xs text-zinc-600 sm:px-6">
        © {new Date().getFullYear()} Luxe Mobile Detail. Demo landing page.
      </footer>
    </main>
  );
}
