import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '@/data/navigation';
import { PERSONAL, SOCIAL_LINKS } from '@/data/personal';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-primary-200/70 bg-primary-50/60 dark:border-white/10 dark:bg-primary-950">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-light text-sm font-bold text-white">
                AA
              </span>
              <span className="text-base font-bold text-primary-900 dark:text-white">
                {PERSONAL.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-500 dark:text-primary-400">
              Electronics Engineer | Project Manager | Software Engineer. Bridging engineering,
              project management, and technology to deliver innovative solutions.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-900 dark:text-white">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-500 transition-colors hover:text-accent dark:text-primary-400 dark:hover:text-accent-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-900 dark:text-white">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-sm text-primary-500 transition-colors hover:text-accent dark:text-primary-400 dark:hover:text-accent-light"
                  >
                    <social.icon className="h-4 w-4" />
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-200/70 pt-6 dark:border-white/10 sm:flex-row">
          <p className="text-xs text-primary-500 dark:text-primary-500">
            © {year} {PERSONAL.name}. All rights reserved.
          </p>
          <p className="text-xs text-primary-400 dark:text-primary-500">
            Designed &amp; built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
