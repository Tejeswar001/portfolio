const links = [
  { label: "Email", href: "mailto:tejeswarnaidu9@gmail.com" },
  { label: "GitHub", href: "https://github.com/Tejeswar001" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tejeswar-" },
  { label: "Resume (PDF)", href: "/tej-resume.pdf" },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-5 sm:px-8 pb-10">
      <div className="border-t border-foreground pt-12 grid md:grid-cols-[1.4fr_1fr] gap-10">
        <div>
          <h2 className="text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.015em] max-w-[22ch]">
            Looking for data and machine learning work that ships.
          </h2>
          <p className="mt-5 font-serif text-lg leading-[1.6] text-muted-foreground max-w-[34rem]">
            Email is the fastest way to reach me.
          </p>
        </div>
        <ul className="self-end divide-y divide-border border-y border-border">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="flex items-center justify-between py-3 hover:text-primary"
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span>{l.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-2 text-sm text-muted-foreground">
        <span>Tejeswar Naidu S, Andhra Pradesh, India</span>
        <a href="#top" className="underline underline-offset-4 hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  );
}
