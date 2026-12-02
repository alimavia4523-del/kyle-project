import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, SiteFooter, SiteHeader } from "../components/site-shell";

export const metadata: Metadata = {
  title: "Contact | Kyle Edwards",
  description:
    "Get in touch with Kyle Edwards about your brand, website or digital project.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#f7f6f1] text-[#20251f]">
      <SiteHeader activePage="contact" />
      <section
        aria-labelledby="contact-title"
        className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-16 lg:px-12 lg:pb-32"
        data-reveal
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
          Get in touch
        </p>
        <div className="mt-5 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h1
              className="max-w-3xl font-serif text-[clamp(3.2rem,7vw,6.6rem)] leading-[0.96] tracking-[-0.055em]"
              id="contact-title"
            >
              Have a good
              <br />
              <span className="italic text-[#59735a]">one in mind?</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#666a61] sm:text-lg sm:leading-8">
              Tell me a little about what you&apos;re working on, what you
              hope to make, and where you&apos;d like a hand. I&apos;ll get
              back to you to set up a first conversation.
            </p>
            <a
              className="motion-button mt-8 inline-flex items-center gap-3 rounded-full bg-[#263b2d] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#38533f]"
              href="mailto:hello@kyleedwards.design?subject=Let%27s%20work%20together"
            >
              Email me <ArrowUpRight className="size-4" />
            </a>
          </div>

          <aside
            className="tilt-card rounded-[1.5rem] border border-[#e2e1d8] bg-[#fbfaf6] p-6 sm:p-8"
            data-reveal
            data-reveal-delay="1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
              A good place to start
            </p>
            <h2 className="mt-4 font-serif text-2xl tracking-tight">
              A few details are plenty.
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#666a61]">
              <li className="flex gap-3">
                <span className="font-medium text-[#9b8062]">01</span>
                What are you hoping to make or improve?
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-[#9b8062]">02</span>
                What would a successful result look like?
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-[#9b8062]">03</span>
                Is there a date or milestone you&apos;re working toward?
              </li>
            </ul>
            <div className="mt-8 border-t border-[#e5e4dc] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#85877e]">
                Prefer to browse first?
              </p>
              <Link
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#354332] transition hover:text-[#71846c]"
                href="/work"
              >
                See selected work <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
