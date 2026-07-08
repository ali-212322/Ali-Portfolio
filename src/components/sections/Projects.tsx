import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Sparkles } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { PROJECTS } from '@/data/projects';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected work across web, mobile & hardware"
        description="A blend of full-stack platforms, mobile apps, and embedded systems — built to solve real problems end to end."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid gap-6 md:grid-cols-2"
      >
        {PROJECTS.map((project) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            className={cn(
              'glass-card group relative flex flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow sm:p-8',
              project.featured && 'md:col-span-1',
            )}
          >
            {project.featured && (
              <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent dark:text-accent-light">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}

            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent/15 to-success/10 text-accent ring-1 ring-inset ring-accent/15 dark:text-accent-light">
              <project.icon className="h-7 w-7" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-accent dark:text-accent-light">
              {project.category}
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-primary-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-500 dark:text-primary-400">
              {project.description}
            </p>

            {(project.problem || project.role || project.impact) && (
              <dl className="mt-5 space-y-3 rounded-2xl border border-primary-200/50 bg-primary-50/40 p-4 dark:border-white/5 dark:bg-white/[0.02]">
                {project.problem && (
                  <ProjectMeta label="Problem" tone="text-primary-500 dark:text-primary-400">
                    {project.problem}
                  </ProjectMeta>
                )}
                {project.role && (
                  <ProjectMeta label="My Role" tone="text-accent dark:text-accent-light">
                    {project.role}
                  </ProjectMeta>
                )}
                {project.impact && (
                  <ProjectMeta label="Impact" tone="text-success">
                    {project.impact}
                  </ProjectMeta>
                )}
              </dl>
            )}

            {project.features && (
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-1.5 text-xs text-primary-500 dark:text-primary-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-wrap gap-2 border-t border-primary-200/60 pt-5 dark:border-white/10">
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>

            {project.links && (
              <div className="mt-5 flex items-center gap-4">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline dark:text-accent-light"
                  >
                    Live Demo <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {project.links.repo && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-accent dark:text-primary-300 dark:hover:text-accent-light"
                  >
                    <Github className="h-4 w-4" /> Code
                  </a>
                )}
              </div>
            )}
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}

function ProjectMeta({
  label,
  tone,
  children,
}: {
  label: string;
  tone: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-0.5 sm:grid-cols-[5rem_1fr]">
      <dt
        className={cn(
          'text-[10px] font-bold uppercase tracking-wider pt-0.5',
          tone,
        )}
      >
        {label}
      </dt>
      <dd className="text-sm leading-relaxed text-primary-600 dark:text-primary-300">
        {children}
      </dd>
    </div>
  );
}
