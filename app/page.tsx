import { SiteFooter, SiteHeader } from "./components/site-shell";

const services = [
  {
    number: "01",
    title: "Brand & direction",
    description:
      "A clear point of view for your brand, from the first big idea to the details people remember.",
    tags: ["Positioning", "Visual identity", "Art direction"],
  },
  {
    number: "02",
    title: "Web design",
    description:
      "Thoughtful, easy-to-use digital experiences that make your next step feel obvious.",
    tags: ["Websites", "Design systems", "Prototyping"],
  },
  {
    number: "03",
    title: "Development",
    description:
      "Fast, accessible builds made with care, ready to grow alongside your business.",
    tags: ["Next.js", "Frontend", "Optimization"],
  },
];

const process = [
  {
    number: "01",
    title: "Align",
    description:
      "We get clear on your goals, audience and what success needs to look like.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "Together we find the right story, structure and visual direction.",
  },
  {
    number: "03",
    title: "Make",
    description:
      "Design and development come together in a fast, accessible experience.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We polish the details, share the work and make sure you feel ready to grow.",
  },
];

const projects = [
  {
    type: "Identity · Digital",
    name: "Fieldnotes Studio",
    description: "A more human home for a small creative team.",
    color: "bg-[#dce6d5]",
    mark: "F.",
    markColor: "text-[#354d3d]",
    accent: "bg-[#f3b84e]",
  },
  {
    type: "Strategy · Website",
    name: "Sunday Supply",
    description: "A brighter online shop for everyday essentials.",
    color: "bg-[#f0dfd0]",
    mark: "S",
    markColor: "text-[#8b4e37]",
    accent: "bg-[#d97252]",
  },
];

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M5 15 15 5M6 5h9v9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article className="group tilt-card" data-reveal>
      <div
        className={`relative flex aspect-[1.18] items-center justify-center overflow-hidden rounded-[1.5rem] ${project.color}`}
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
            className={`font-serif text-7xl leading-none sm:text-8xl ${project.markColor}`}
          >
            {project.mark}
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
            {project.type}
          </p>
          <h3 className="mt-2 font-serif text-2xl tracking-tight text-[#20251f]">
            {project.name}
          </h3>
          <p className="mt-1 text-sm leading-6 text-[#70736a]">
            {project.description}
          </p>
        </div>
        <a
          aria-label={`Learn more about ${project.name}`}
          className="motion-button mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[#d8d8cf] text-[#30382e] transition hover:border-[#263b2d] hover:bg-[#263b2d] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263b2d]"
          href="/work"
        >
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#f7f6f1] text-[#20251f]">
      <SiteHeader activePage="home" />

      <section
        aria-labelledby="hero-title"
        className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-36 lg:pt-20"
        id="home"
      >
        <div className="relative z-10" data-reveal>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dcded4] bg-white/70 px-3.5 py-2 text-xs font-medium tracking-wide text-[#555d50]">
            <span className="size-2 rounded-full bg-[#759174]" />
            Independent designer &amp; developer
          </p>
          <h1
            className="max-w-3xl font-serif text-[clamp(3.4rem,8vw,7.1rem)] leading-[0.94] tracking-[-0.055em] text-[#20251f]"
            id="hero-title"
          >
            Good ideas,{" "}
            <span className="italic text-[#59735a]">made real.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#666a61] sm:text-lg sm:leading-8">
            I help thoughtful businesses find their voice and bring it to life
            online — with considered design and dependable code.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              className="motion-button inline-flex items-center gap-3 rounded-full bg-[#263b2d] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#38533f]"
              href="/work"
            >
              Explore my work <ArrowUpRight className="size-4" />
            </a>
            <a
              className="motion-button rounded-full px-3 py-3 text-sm font-medium text-[#555d50] underline decoration-[#bcc4b8] underline-offset-4 transition hover:text-[#20251f]"
              href="/about"
            >
              A little about me
            </a>
          </div>
          <div className="mt-12 flex items-center gap-3 text-xs text-[#73766e] sm:mt-16">
            <span aria-hidden="true" className="h-px w-9 bg-[#aeb3a8]" />
            Working worldwide from the Pacific Northwest
          </div>
        </div>

        <div
          aria-label="Abstract preview of a creative website"
          className="relative mx-auto w-full max-w-[34rem] lg:ml-auto"
          data-reveal
          data-reveal-delay="1"
          role="img"
        >
          <div className="hero-float absolute -right-8 -top-8 size-36 rounded-full bg-[#e6bd77]/50 blur-2xl sm:size-52" />
          <div className="hero-float hero-float-delayed absolute -bottom-9 -left-8 size-40 rounded-full bg-[#b7c8b3]/60 blur-2xl sm:size-56" />
          <div className="tilt-card relative rotate-[2deg] rounded-[1.6rem] border border-white/80 bg-[#e8e9df] p-3 shadow-[0_35px_80px_-40px_rgba(36,47,37,0.45)] sm:rounded-[2rem] sm:p-4">
            <div className="overflow-hidden rounded-[1.1rem] bg-[#f9f8f2] sm:rounded-[1.5rem]">
              <div className="flex items-center justify-between border-b border-[#e7e6dc] px-4 py-3 sm:px-6 sm:py-4">
                <span className="font-serif text-sm font-semibold tracking-tight text-[#304331]">
                  good things grow
                </span>
                <div className="flex gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#d9d8cc]" />
                  <span className="size-1.5 rounded-full bg-[#d9d8cc]" />
                  <span className="size-1.5 rounded-full bg-[#d9d8cc]" />
                </div>
              </div>
              <div className="relative flex min-h-[18rem] flex-col justify-between overflow-hidden bg-[#dce4d6] p-6 sm:min-h-[25rem] sm:p-9">
                <div className="absolute -right-16 top-9 size-56 rounded-full border border-[#647b61]/25 sm:size-72" />
                <div className="absolute -right-7 top-20 size-40 rounded-full border border-[#647b61]/25 sm:size-52" />
                <div className="relative">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#65765d] sm:text-[10px]">
                    A slower kind of living
                  </p>
                  <p className="mt-5 max-w-xs font-serif text-4xl leading-[0.98] tracking-[-0.045em] text-[#314a35] sm:text-6xl">
                    Find your
                    <br />
                    own rhythm.
                  </p>
                </div>
                <div className="relative flex items-end justify-between">
                  <span className="rounded-full bg-[#314a35] px-4 py-2 text-[10px] font-medium tracking-wide text-white sm:px-5 sm:py-2.5 sm:text-xs">
                    Discover the collection
                  </span>
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#edbd68] sm:size-[4.5rem]">
                    <span className="font-serif text-3xl text-[#314a35]">✳</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-float absolute -bottom-7 right-0 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg shadow-[#263b2d]/10 sm:-right-5 sm:px-5 sm:py-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#85877e]">
              Design meets detail
            </p>
            <p className="mt-1 text-sm font-medium text-[#354332]">
              Made to feel like you.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-title"
        className="border-y border-[#e5e4dc] bg-[#fbfaf6]"
        id="services"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
                The good stuff
              </p>
              <h2
                className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-[-0.04em] sm:text-5xl"
                id="services-title"
              >
                Small details.
                <br />
                <span className="italic text-[#59735a]">Big picture.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#6d7067] sm:text-base">
                The right mix of thinking, design and technology to take a good
                idea somewhere meaningful.
              </p>
            </div>
            <div className="divide-y divide-[#e5e4dc]">
              {services.map((service, index) => (
                <article
                  className="tilt-card -mx-4 grid gap-3 rounded-2xl px-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7"
                  data-reveal
                  data-reveal-delay={index + 1}
                  key={service.number}
                >
                  <span className="pt-1 text-xs font-medium tracking-wider text-[#9b8062]">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#6d7067]">
                      {service.description}
                    </p>
                    <ul
                      aria-label={`${service.title} services`}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {service.tags.map((tag) => (
                        <li
                          className="rounded-full border border-[#e2e1d8] px-3 py-1 text-[11px] text-[#686b62]"
                          key={tag}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="work-title"
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        id="work"
      >
        <div
          className="mb-10 flex flex-wrap items-end justify-between gap-5 sm:mb-12"
          data-reveal
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
              A few good projects
            </p>
            <h2
              className="mt-4 font-serif text-4xl tracking-[-0.04em] sm:text-5xl"
              id="work-title"
            >
              Made with intention.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#6d7067]">
            A snapshot of the kind of thoughtful work I love to do.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-9">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="process-title"
        className="border-y border-[#e5e4dc] bg-[#fbfaf6]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
                Good work, made together
              </p>
              <h2
                className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-[-0.04em] sm:text-5xl"
                id="process-title"
              >
                A clear path
                <br />
                <span className="italic text-[#59735a]">from idea to live.</span>
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {process.map((step, index) => (
                <article
                  className="tilt-card rounded-2xl border border-[#e5e4dc] bg-[#f7f6f1] p-5 sm:p-6"
                  data-reveal
                  data-reveal-delay={(index % 3) + 1}
                  key={step.number}
                >
                  <p className="text-xs font-medium tracking-wider text-[#9b8062]">
                    {step.number}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#6d7067]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-title"
        className="bg-[#263b2d] text-[#f7f6f1]"
        data-reveal
        id="about"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5b28a]">
              A little about me
            </p>
            <h2
              className="mt-4 font-serif text-4xl leading-tight tracking-[-0.04em] sm:text-5xl"
              id="about-title"
            >
              One partner, from first sketch to final pixel.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#d3d8d0] sm:text-base">
              I&apos;m Kyle — an independent creative who likes clear ideas,
              useful websites and working with good people. You get thoughtful
              collaboration, direct communication and work built to last.
            </p>
          </div>
          <a
            className="motion-button inline-flex w-fit items-center gap-3 rounded-full bg-[#e9bd73] px-6 py-3.5 text-sm font-medium text-[#263b2d] transition hover:bg-[#f2cd8b]"
            href="/contact"
          >
            Have a project in mind? <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
