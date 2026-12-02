import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, SiteFooter, SiteHeader } from "../components/site-shell";

export const metadata: Metadata = {
  title: "About | Kyle Edwards",
  description:
    "Learn about Kyle Edwards, an independent designer and developer partnering with thoughtful businesses.",
};

const principles = [
  {
    number: "01",
    title: "Start with listening",
    description:
      "Good work begins with understanding your people, your goals and what makes your business yours.",
  },
  {
    number: "02",
    title: "Make the complex clear",
    description:
      "A strong idea should be easy to understand, useful to navigate and rewarding to spend time with.",
  },
  {
    number: "03",
    title: "Sweat the details",
    description:
      "From the first sketch to the final responsive check, thoughtful details make the whole experience better.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#f7f6f1] text-[#20251f]">
      <SiteHeader activePage="about" />
      <section
        aria-labelledby="about-title"
        className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-16 lg:px-12 lg:pb-32"
        data-reveal
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
          A little about me
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <h1
            className="max-w-3xl font-serif text-[clamp(3.2rem,7vw,6.6rem)] leading-[0.96] tracking-[-0.055em]"
            id="about-title"
          >
            Thoughtful work,
            <br />
            <span className="italic text-[#59735a]">good people.</span>
          </h1>
          <p className="max-w-lg text-base leading-7 text-[#666a61] sm:text-lg sm:leading-8">
            I&apos;m Kyle — an independent designer and developer partnering
            with thoughtful businesses to bring clear ideas to life online.
            Strategy, design and development, with one person who cares about
            the whole thing.
          </p>
        </div>

        <div
          className="mt-14 grid overflow-hidden rounded-[1.75rem] bg-[#263b2d] text-[#f7f6f1] sm:mt-20 lg:grid-cols-[0.85fr_1.15fr]"
          data-reveal
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-[#dce4d6] p-8 sm:min-h-80 lg:min-h-[25rem]">
            <div className="absolute -right-10 -top-16 size-64 rounded-full border border-[#647b61]/30" />
            <div className="absolute -bottom-16 -left-7 size-56 rounded-full border border-[#647b61]/30" />
            <div className="relative flex size-40 items-center justify-center rounded-full bg-[#edbd68] sm:size-52">
              <span className="font-serif text-7xl tracking-[-0.08em] text-[#314a35] sm:text-8xl">
                KE
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5b28a]">
              Independent by design
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              A direct, collaborative way to make your next thing.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#d3d8d0] sm:text-base">
              You work with me from the first conversation through launch.
              That means fewer handoffs, open communication and a consistent
              point of view across every part of the project.
            </p>
            <Link
              className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#edbd68] transition hover:text-white"
              href="/work"
            >
              See selected projects <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="principles-title"
        className="border-y border-[#e5e4dc] bg-[#fbfaf6]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
                How I work
              </p>
              <h2
                className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-[-0.04em] sm:text-5xl"
                id="principles-title"
              >
                Clear thinking.
                <br />
                <span className="italic text-[#59735a]">Careful making.</span>
              </h2>
            </div>
            <div className="divide-y divide-[#e5e4dc]">
              {principles.map((principle, index) => (
                <article
                  className="tilt-card grid gap-3 rounded-2xl px-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7"
                  data-reveal
                  data-reveal-delay={(index % 3) + 1}
                  key={principle.number}
                >
                  <span className="pt-1 text-xs font-medium tracking-wider text-[#9b8062]">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#6d7067]">
                      {principle.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center lg:px-12"
        data-reveal
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
            Have something in mind?
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
            Let&apos;s make it a good one.
          </h2>
        </div>
        <Link
          className="motion-button inline-flex items-center gap-3 rounded-full bg-[#263b2d] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#38533f]"
          href="/contact"
        >
          Get in touch <ArrowUpRight className="size-4" />
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
