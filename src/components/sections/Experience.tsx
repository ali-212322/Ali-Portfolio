import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EXPERIENCE } from '@/data/experience';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

export function Experience() {
  return (
    <Section id="experience" className="bg-primary-50/50 dark:bg-primary-900/20">
      <SectionHeading
        eyebrow="Professional Experience"
        title="A career across four disciplines"
        description="From instrumentation and safety to project delivery and software — each role compounds into a uniquely cross-functional skill set."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid gap-6 md:grid-cols-2"
      >
        {EXPERIENCE.map((exp, index) => (
          <motion.article
            key={exp.role}
            variants={fadeUp}
            className="glass-card group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow sm:p-7"
          >
            <span
              className={cn(
                'absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80',
                exp.accent,
              )}
            />
            <div className="flex items-start justify-between gap-4">
              <div
                className={cn(
                  'grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                  exp.accent,
                )}
              >
                <exp.icon className="h-6 w-6" />
              </div>
              <span className="rounded-full border border-primary-200/70 bg-white/60 px-3 py-1 text-xs font-semibold text-primary-500 dark:border-white/10 dark:bg-white/5 dark:text-primary-400">
                {String(index + 1).padStart(2, '0')} · {exp.period}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-primary-900 dark:text-white">{exp.role}</h3>
            <p className="text-sm font-medium text-accent dark:text-accent-light">{exp.domain}</p>
            <p className="mt-3 text-sm leading-relaxed text-primary-500 dark:text-primary-400">
              {exp.summary}
            </p>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-primary-400 dark:text-primary-500">
              Focus areas
            </p>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {exp.responsibilities.map((resp) => (
                <li
                  key={resp}
                  className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-300"
                >
                  <Check className="h-4 w-4 shrink-0 text-success" />
                  {resp}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
