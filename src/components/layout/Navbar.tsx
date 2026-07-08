import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SECTION_IDS } from '@/data/navigation';
import { PERSONAL } from '@/data/personal';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled((prev) => {
        const next = window.scrollY > 16;
        return prev === next ? prev : next;
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = () => setOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-primary-200/70 bg-canvas/80 backdrop-blur-xl dark:border-white/10 dark:bg-primary-950/80'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="container flex h-16 items-center justify-between lg:h-20">
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus-ring rounded-lg"
          aria-label="Ali Almaghrabi — home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-light text-sm font-bold text-white shadow-glow">
            AA
          </span>
          <span className="hidden text-base font-bold tracking-tight text-primary-900 dark:text-white sm:block">
            Ali Almaghrabi
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-ring',
                  isActive
                    ? 'text-accent dark:text-accent-light'
                    : 'text-primary-600 hover:text-primary-900 dark:text-primary-300 dark:hover:text-white',
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button as="a" href="#contact" size="sm" className="hidden sm:inline-flex">
            Let’s Talk
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-primary-200/80 bg-white/70 text-primary-700 focus-ring dark:border-white/10 dark:bg-white/5 dark:text-primary-200 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-primary-200/70 bg-canvas/95 backdrop-blur-xl dark:border-white/10 dark:bg-primary-950/95 lg:hidden"
          >
            <div className="container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-primary-700 transition-colors hover:bg-accent/10 hover:text-accent dark:text-primary-200 dark:hover:text-accent-light"
                >
                  {link.label}
                </a>
              ))}
              <Button as="a" href={PERSONAL.cvPath} download className="mt-2" onClick={handleNavClick}>
                Download CV
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
