import type { Metadata } from 'next';
import Link from 'next/link';

import './globals.css';

export const metadata: Metadata = {
  title: 'TSX Patterns',
  description: 'Real-world React/Next.js pattern reference for shipping faster.',
};

const primaryNav = [
  { href: '/patterns', label: 'Patterns' },
  { href: '/docs', label: 'Docs' },
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink-950 text-slate-50 antialiased">
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10">
          <header className="flex flex-col gap-6 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
            <Link className="text-xl font-semibold tracking-tight" href="/">
              TSX Patterns
            </Link>
            <nav aria-label="Primary">
              <ul className="flex flex-wrap gap-4 text-sm text-white/70">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link className="transition hover:text-white" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          <main className="flex-1 py-10">{children}</main>

          <footer className="border-t border-white/10 pt-6 text-xs text-white/60">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} tsx-patterns.com · MIT License</p>
              <div className="flex flex-wrap gap-4">
                <Link className="transition hover:text-white" href="/about">
                  About
                </Link>
                <Link className="transition hover:text-white" href="/privacy">
                  Privacy
                </Link>
                <Link className="transition hover:text-white" href="/terms">
                  Terms
                </Link>
                <a className="transition hover:text-white" href="mailto:thive8564@gmail.com">
                  Contact
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
