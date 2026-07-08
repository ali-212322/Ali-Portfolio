import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/skills';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

export function Skills() {
  return (
    <Section id="skills" className="bg-primary-50/50 dark:bg-primary-900/20">
      <SectionHeading
        eyebrow="Skills & Expertise"
        title="A versatile, cross-domain toolkit"
        description="Technical proficiency spanning engineering systems, structured project delivery, and modern software development."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid gap-6 md:grid-cols-2"
      >
        {SKILL_CATEGORIES.map((category) => (
          <motion.div key={category.title} variants={fadeUp} className="glass-card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                  category.accent,
                )}
              >
                <category.icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-primary-900 dark:text-white">
                {category.title}
              </h3>
            </div>

            <div className="mt-6 space-y-4">
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-primary-700 dark:text-primary-200">
                      {skill.name}
                    </span>
                    <span className="text-xs font-semibold text-primary-400 dark:text-primary-500">
                      {skill.level}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${skill.name} proficiency`}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-1.5 h-2 overflow-hidden rounded-full bg-primary-200/70 dark:bg-white/10"
                  >
                    <motion.div
                      className={cn('h-full rounded-full bg-gradient-to-r', category.accent)}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
