import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EDUCATION } from '@/data/education';
import { CERTIFICATIONS } from '@/data/certifications';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

const statusStyles: Record<string, string> = {
  completed: 'bg-success/10 text-success',
  'in-progress': 'bg-accent/10 text-accent dark:text-accent-light',
  planned: 'bg-primary-200 text-primary-500 dark:bg-white/10 dark:text-primary-300',
};

const statusLabels: Record<string, string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  planned: 'Planned',
};

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education & Certifications"
        title="Foundations and continuous learning"
        description="A formal engineering education complemented by intensive software training and ongoing professional development."
      />

      {/* Education */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid gap-6 md:grid-cols-2"
      >
        {EDUCATION.map((edu) => (
          <motion.article
            key={edu.institution}
            variants={fadeUp}
            className="glass-card relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-light text-white shadow-sm">
                <edu.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent dark:text-accent-light">
                  {edu.period} · {edu.credential}
                </p>
                <h3 className="mt-1 text-lg font-bold text-primary-900 dark:text-white">
                  {edu.institution}
                </h3>
                <p className="text-sm font-medium text-primary-500 dark:text-primary-400">
                  {edu.field}
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 border-t border-primary-200/60 pt-5 dark:border-white/10">
              {edu.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-300"
                >
                  <Check className="h-4 w-4 shrink-0 text-success" />
                  {highlight}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>

      {/* Certifications */}
      <div className="mt-16" id="certifications">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center text-lg font-semibold text-primary-900 dark:text-white"
        >
          Certifications &amp; Programs
        </motion.h3>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.title}
              variants={fadeUp}
              className="glass-card flex flex-col p-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent dark:text-accent-light">
                  <cert.icon className="h-5 w-5" />
                </span>
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                    statusStyles[cert.status],
                  )}
                >
                  {statusLabels[cert.status]}
                </span>
              </div>
              <h4 className="mt-4 text-sm font-bold leading-snug text-primary-900 dark:text-white">
                {cert.title}
              </h4>
              <p className="mt-auto pt-2 text-xs text-primary-500 dark:text-primary-400">
                {cert.issuer} · {cert.year}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
