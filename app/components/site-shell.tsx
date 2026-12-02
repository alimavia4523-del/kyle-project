import Link from "next/link";

type Page = "home" | "about" | "work" | "contact";

const navigation = [
  { href: "/", label: "Home", page: "home" },
  { href: "/work", label: "Work", page: "work" },
  { href: "/about", label: "About", page: "about" },
  { href: "/contact", label: "Contact", page: "contact" },
] as const;

export function ArrowUpRight({ className = "" }: { className?: string }) {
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

export function SiteHeader({ activePage }: { activePage: Page }) {
  const linkClass = (page: Page) =>
    `text-sm transition hover:text-[#20251f] ${
      page === activePage
        ? "font-medium text-[#263b2d]"
        : "text-[#62665e]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e4dc]/80 bg-[#f7f6f1]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <Link
            aria-label="Kyle Edwards home"
            className="font-serif text-xl font-semibold tracking-tight"
            href="/"
          >
            kyle edwards<span className="text-[#b56a48]">.</span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navigation.map((item) => (
              <Link
                aria-current={item.page === activePage ? "page" : undefined}
                className={linkClass(item.page)}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            className="motion-button inline-flex items-center gap-2 rounded-full bg-[#263b2d] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#38533f] sm:px-5 sm:text-sm"
            href="/contact"
          >
            Let&apos;s talk <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <nav
          aria-label="Mobile navigation"
          className="mt-3 flex items-center justify-between border-t border-[#e5e4dc] pt-3 md:hidden"
        >
          {navigation.map((item) => (
            <Link
              aria-current={item.page === activePage ? "page" : undefined}
              className={`${linkClass(item.page)} text-xs`}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#f7f6f1]">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-[#e1e0d8] pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7258]">
              Have a good one in mind?
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.04em] sm:text-5xl">
              Let&apos;s make it happen.
            </h2>
          </div>
          <Link
            className="motion-button inline-flex w-fit items-center gap-3 rounded-full bg-[#263b2d] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#38533f]"
            href="/contact"
          >
            Start a conversation <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-10 border-b border-[#e1e0d8] py-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.15fr] lg:gap-12">
          <div className="max-w-xs">
            <Link
              className="font-serif text-xl font-semibold tracking-tight text-[#30392f]"
              href="/"
            >
              kyle edwards<span className="text-[#b56a48]">.</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#70736a]">
              Independent design and development for people building
              thoughtful things.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7258]">
              Explore
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-3"
            >
              <Link
                className="text-sm text-[#62665e] transition hover:text-[#20251f]"
                href="/"
              >
                Home
              </Link>
              <Link
                className="text-sm text-[#62665e] transition hover:text-[#20251f]"
                href="/work"
              >
                Work
              </Link>
              <Link
                className="text-sm text-[#62665e] transition hover:text-[#20251f]"
                href="/about"
              >
                About
              </Link>
              <Link
                className="text-sm text-[#62665e] transition hover:text-[#20251f]"
                href="/contact"
              >
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7258]">
              Around the web
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              <a
                className="motion-button w-fit text-sm text-[#62665e] transition hover:text-[#20251f]"
                href="https://www.linkedin.com/"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a
                className="motion-button w-fit text-sm text-[#62665e] transition hover:text-[#20251f]"
                href="https://www.instagram.com/"
                rel="noreferrer"
                target="_blank"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7258]">
              Say hello
            </h2>
            <a
              className="mt-4 inline-block text-sm font-medium text-[#354332] underline decoration-[#bcc4b8] underline-offset-4 transition hover:text-[#71846c]"
              href="mailto:hello@kyleedwards.design"
            >
              hello@kyleedwards.design
            </a>
            <p className="mt-3 text-sm text-[#70736a]">
              Pacific Northwest · Working worldwide
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-5 text-xs text-[#777a71] sm:flex-row sm:items-center sm:justify-between">
          <p>© Kyle Edwards. All rights reserved.</p>
          <p>Independent by design. Thoughtful by nature.</p>
        </div>
      </div>
    </footer>
  );
}
