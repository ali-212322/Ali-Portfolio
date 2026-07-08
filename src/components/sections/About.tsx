import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ABOUT_BIO, ABOUT_TIMELINE } from '@/data/about';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="Engineering depth meets software fluency"
        description="A multidisciplinary professional connecting the physical and digital worlds — from instrumentation and the water sector to full-stack software."
      />

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Biography */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-5"
        >
          {ABOUT_BIO.map((paragraph, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className="text-base leading-relaxed text-primary-600 dark:text-primary-300"
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 pt-2">
            {[
              { k: 'Degree', v: 'Electronics & Communications Eng.' },
              { k: 'University', v: 'University of Business & Technology' },
              { k: 'Focus', v: 'Engineering · PM · Software' },
              { k: 'Training', v: 'Tuwaiq Academy' },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-xl border border-primary-200/70 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
              >
                <dt className="text-xs font-semibold uppercase tracking-wider text-accent dark:text-accent-light">
                  {item.k}
                </dt>
                <dd className="mt-1 text-sm font-medium text-primary-700 dark:text-primary-200">
                  {item.v}
                </dd>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-accent/50 before:via-primary-200 before:to-transparent dark:before:via-white/10"
        >
          {ABOUT_TIMELINE.map((item) => (
            <motion.li key={item.title} variants={fadeUp} className="relative pl-14">
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl border border-primary-200/70 bg-white text-accent shadow-sm dark:border-white/10 dark:bg-primary-900 dark:text-accent-light">
                <item.icon className="h-5 w-5" />
              </span>
              <div className="rounded-xl border border-transparent p-1 transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <h3 className="text-base font-semibold text-primary-900 dark:text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs font-medium text-accent dark:text-accent-light">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-primary-500 dark:text-primary-400">
                  {item.organization}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-primary-500 dark:text-primary-400">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </Section>
  );
}
