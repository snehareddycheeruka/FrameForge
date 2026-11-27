export default function Footer() {
  const links = [
    { href: '#about', label: 'About' },
    { href: '#docs', label: 'Docs' },
    { href: '#contact', label: 'Contact' },
    { href: '#', label: 'Privacy' },
  ];

  return (
    <footer className="border-t border-neutral-200 bg-white px-4 py-12 text-neutral-600 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-400">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">

        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-white">
              FF
            </div>

            <span className="text-lg font-semibold text-neutral-900 dark:text-white">
              FrameForge
            </span>
          </div>

          <p className="mt-2 text-sm">
            Bridging the gap between two frames
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:justify-center">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm transition hover:text-neutral-900 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="text-sm md:text-right">
          © 2026 FrameForge. Powered by Google&apos;s FILM model.
        </div>

      </div>
    </footer>
  );
}
