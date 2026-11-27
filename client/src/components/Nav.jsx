import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

function SunIcon() {
return ( <svg
   xmlns="http://www.w3.org/2000/svg"
   width="18"
   height="18"
   viewBox="0 0 24 24"
   fill="none"
   stroke="currentColor"
   strokeWidth="2"
   strokeLinecap="round"
   strokeLinejoin="round"
 > <circle cx="12" cy="12" r="4" /> <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /> </svg>
);
}

function MoonIcon() {
return ( <svg
   xmlns="http://www.w3.org/2000/svg"
   width="18"
   height="18"
   viewBox="0 0 24 24"
   fill="none"
   stroke="currentColor"
   strokeWidth="2"
   strokeLinecap="round"
   strokeLinejoin="round"
 > <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /> </svg>
);
}

function MenuIcon() {
return ( <svg
   xmlns="http://www.w3.org/2000/svg"
   width="22"
   height="22"
   viewBox="0 0 24 24"
   fill="none"
   stroke="currentColor"
   strokeWidth="2"
   strokeLinecap="round"
   strokeLinejoin="round"
 > <line x1="4" x2="20" y1="12" y2="12" /> <line x1="4" x2="20" y1="6" y2="6" /> <line x1="4" x2="20" y1="18" y2="18" /> </svg>
);
}

function CloseIcon() {
return ( <svg
   xmlns="http://www.w3.org/2000/svg"
   width="22"
   height="22"
   viewBox="0 0 24 24"
   fill="none"
   stroke="currentColor"
   strokeWidth="2"
   strokeLinecap="round"
   strokeLinejoin="round"
 > <path d="M18 6 6 18M6 6l12 12" /> </svg>
);
}

function getInitials(email) {
return email ? email.slice(0, 2).toUpperCase() : '?';
}

export default function Nav() {
const { user, logout } = useAuth();
const { isDark, toggleTheme } = useTheme();
const [menuOpen, setMenuOpen] = useState(false);

const links = [
{ href: '#how-it-works', label: 'How it works' },
{ href: '#docs', label: 'Docs' },
];

return ( <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl"> <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">


    {/* Logo */}
    <a href="#" className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold text-white shadow-lg shadow-accent/20">
        FF
      </div>

      <span className="text-lg font-semibold tracking-tight text-white">
        FrameForge
      </span>
    </a>

    {/* Desktop navigation */}
    <div className="hidden items-center gap-7 md:flex">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="text-sm text-neutral-400 transition hover:text-white"
        >
          {link.label}
        </a>
      ))}

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-lg p-2 text-neutral-400 transition hover:bg-white/5 hover:text-white"
        aria-label="Toggle theme"
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>

      {user ? (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
            {getInitials(user.email)}
          </div>

          <span className="max-w-[180px] truncate text-sm text-neutral-300">
            {user.email}
          </span>

          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-neutral-300 transition hover:bg-white/5 hover:text-white"
          >
            Logout
          </button>
        </div>
      ) : (
        <a
          href="#auth"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-accent/10 transition hover:opacity-90"
        >
          Get Started
        </a>
      )}
    </div>

    {/* Mobile menu button */}
    <button
      type="button"
      className="rounded-lg p-2 text-neutral-300 transition hover:bg-white/5 md:hidden"
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label="Toggle menu"
    >
      {menuOpen ? <CloseIcon /> : <MenuIcon />}
    </button>
  </div>

  {/* Mobile navigation */}
  {menuOpen && (
    <div className="border-t border-white/10 bg-neutral-950 px-4 py-5 md:hidden">
      <div className="flex flex-col gap-5">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-sm text-neutral-300 transition hover:text-white"
          >
            {link.label}
          </a>
        ))}

        <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center gap-2 text-left text-sm text-neutral-300"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
          <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>

        {user ? (
          <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
            <span className="truncate text-sm text-neutral-500">
              {user.email}
            </span>

            <button
              type="button"
              onClick={logout}
              className="text-left text-sm text-red-400"
            >
              Logout
            </button>
          </div>
        ) : (
          <a
            href="#auth"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white"
          >
            Get Started
          </a>
        )}
      </div>
    </div>
  )}
</nav>


);
}
