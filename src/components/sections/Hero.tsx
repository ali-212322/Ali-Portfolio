import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { PERSONAL, SOCIAL_LINKS } from '@/data/personal';
import { STATS } from '@/data/stats';
import { Button } from '@/components/ui/Button';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { fadeUp, staggerContainer } from '@/lib/motion';

function RotatingTitle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % PERSONAL.titles.length);
    }, 2600);

    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="relative inline-block h-[1.2em] overflow-hidden align-bottom"
      aria-label={PERSONAL.titles.join(', ')}
    >
      {PERSONAL.titles.map((title, i) => (
        <motion.span
          key={title}
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-gradient lg:left-0 lg:translate-x-0"
          initial={false}
          animate={{
            y: `${(i - index) * 100}%`,
            opacity: i === index ? 1 : 0,
          }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {title}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  const blob = (duration: number, scale: number, opacity: number[]) =>
    reduceMotion
      ? {}
      : {
          animate: { scale: [1, scale, 1], opacity },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-28"
    >
      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-light bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:bg-grid-dark" />

        <motion.div
          className="absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-accent/20 blur-[120px] dark:bg-accent/25"
          {...blob(9, 1.12, [0.7, 1, 0.7])}
        />

        <motion.div
          className="absolute bottom-[-15%] left-[-10%] h-[420px] w-[420px] rounded-full bg-success/15 blur-[120px] dark:bg-success/20"
          {...blob(11, 1.18, [0.5, 0.8, 0.5])}
        />
      </div>

      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          {/* LEFT */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-200/80 bg-white/70 px-4 py-1.5 text-xs font-medium text-primary-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-primary-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Available for new opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {PERSONAL.name}
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
            >
              <RotatingTitle />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-500 dark:text-primary-400 sm:text-lg lg:mx-0"
            >
              {PERSONAL.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
            >
              <Button as="a" href={PERSONAL.cvPath} download size="lg" className="w-full sm:w-auto">
                <Download className="h-4 w-4" />
                Download CV
              </Button>

              <Button
                as="a"
                href="#projects"
                variant="secondary"
                size="lg"
                className="group w-full sm:w-auto"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>

              <Button
                as="a"
                href="#contact"
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-primary-500 dark:text-primary-400 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {PERSONAL.location}
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-primary-300 dark:bg-primary-600 sm:inline-block" />

              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="rounded-md transition-colors hover:text-accent focus-ring dark:hover:text-accent-light"
                  >
                    <social.icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mx-0"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card group flex flex-col items-center px-4 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                >
                  <stat.icon className="h-5 w-5 text-accent transition-transform duration-300 group-hover:scale-110 dark:text-accent-light" />

                  <dd className="mt-3 text-3xl font-bold text-primary-900 dark:text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </dd>

                  <dt className="mt-1 text-xs font-medium text-primary-500 dark:text-primary-400">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* RIGHT — profile image (visible on all breakpoints) */}
          <motion.div
            variants={fadeUp}
            className="order-1 flex items-center justify-center lg:order-2"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[40px] bg-accent/20 blur-3xl"
              />

              <div className="relative flex h-[360px] w-[280px] items-center justify-center overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/30 shadow-[0_25px_80px_rgba(0,0,0,0.35)] ring-1 ring-cyan-400/10 backdrop-blur-2xl sm:h-[440px] sm:w-[340px] lg:h-[520px] lg:w-[400px] lg:rounded-[40px]">
                <div
                  aria-hidden="true"
                  className="absolute h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
                />
                <img
                  src="/image/profile.png"
                  alt="Portrait of Ali Almaghrabi"
                  width={433}
                  height={577}
                  fetchPriority="high"
                  className="h-[94%] w-[94%] object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
