import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, SiteFooter, SiteHeader } from "../components/site-shell";

export const metadata: Metadata = {
  title: "Work | Kyle Edwards",
  description:
    "A selection of brand, web design and development projects by Kyle Edwards.",
};

const projects = [
  {
    number: "01",
    type: "Identity · Digital",
    name: "Fieldnotes Studio",
    description:
      "A warm, flexible identity and digital home for a small creative team.",
    label: "F.",
    background: "bg-[#dce6d5]",
    foreground: "text-[#354d3d]",
    accent: "bg-[#f3b84e]",
  },
  {
    number: "02",
    type: "Strategy · Website",
    name: "Sunday Supply",
    description:
      "A bright, easy-to-use storefront for thoughtfully made everyday goods.",
    label: "S",
    background: "bg-[#f0dfd0]",
    foreground: "text-[#8b4e37]",
    accent: "bg-[#d97252]",
  },
];

export default function WorkPage() {
  return (
    <main className="bg-[#f7f6f1] text-[#20251f]">
      <SiteHeader activePage="work" />
      <section
        aria-labelledby="work-title"
        className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12"
        data-reveal
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
          Selected work
        </p>
        <div className="mt-5 grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
          <h1
            className="max-w-3xl font-serif text-[clamp(3.2rem,7vw,6.6rem)] leading-[0.96] tracking-[-0.055em]"
            id="work-title"
          >
            Made with
            <br />
            <span className="italic text-[#59735a]">intention.</span>
          </h1>
          <p className="max-w-lg text-base leading-7 text-[#666a61] sm:text-lg sm:leading-8">
            A selection of brand and digital projects built around clear ideas,
            useful experiences and a little personality.
          </p>
        </div>
      </section>

      <section
        aria-label="Project examples"
        className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 sm:grid-cols-2 sm:gap-7 sm:px-8 sm:pb-28 lg:gap-10 lg:px-12"
      >
        {projects.map((project, index) => (
          <article
            className="group tilt-card"
            data-reveal
            data-reveal-delay={(index % 3) + 1}
            key={project.name}
          >
            <div
              className={`relative flex aspect-[1.18] items-center justify-center overflow-hidden rounded-[1.5rem] ${project.background}`}
            >
              <div
                aria-hidden="true"
                className={`absolute -right-10 -top-14 size-48 rounded-full opacity-90 transition-transform duration-500 group-hover:scale-110 ${project.accent}`}
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-7 size-56 rounded-full border border-black/10"
              />
              <div className="relative flex h-[68%] w-[68%] flex-col justify-between rounded-xl bg-[#fbfaf6] p-5 shadow-[0_22px_60px_-32px_rgba(34,40,31,0.45)] sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#42483e]/65">
                    {project.name}
                  </span>
                  <span className="size-2 rounded-full bg-[#71846c]" />
                </div>
                <span
                  className={`font-serif text-7xl leading-none sm:text-8xl ${project.foreground}`}
                >
                  {project.label}
                </span>
                <div className="h-px w-full bg-[#263126]/15" />
              </div>
              <span className="absolute bottom-4 right-5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#263126]/65">
                Concept project
              </span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#74776d]">
                  {project.number} / {project.type}
                </p>
                <h2 className="mt-2 font-serif text-2xl tracking-tight">
                  {project.name}
                </h2>
                <p className="mt-1 max-w-md text-sm leading-6 text-[#70736a]">
                  {project.description}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="motion-button mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[#d8d8cf] text-[#30382e]"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-[#263b2d] text-[#f7f6f1]" data-reveal>
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5b28a]">
              Your project could be next
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Let&apos;s make something worth sharing.
            </h2>
          </div>
          <Link
            className="motion-button inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#e9bd73] px-6 py-3.5 text-sm font-medium text-[#263b2d] transition hover:bg-[#f2cd8b]"
            href="/contact"
          >
            Start a conversation <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
