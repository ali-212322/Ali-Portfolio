import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { PERSONAL, SOCIAL_LINKS } from '@/data/personal';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: FormState = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0A%0D%0A${encodeURIComponent(
      form.message,
    )}`;
    window.location.href = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(
      form.subject || `Portfolio enquiry from ${form.name}`,
    )}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <Section id="contact" className="bg-primary-50/50 dark:bg-primary-900/20">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Let’s build something great together"
        description="Have a project, role, or idea in mind? I’d love to hear about it. Reach out and I’ll get back to you promptly."
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        {/* Info panel */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-6"
        >
          <motion.div variants={fadeUp} className="glass-card p-7">
            <h3 className="text-lg font-bold text-primary-900 dark:text-white">Contact details</h3>
            <p className="mt-2 text-sm leading-relaxed text-primary-500 dark:text-primary-400">
              Prefer email or socials? Use any of the channels below — I’m responsive and happy to
              connect.
            </p>

            <div className="mt-6 space-y-4">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="group flex items-center gap-3 text-sm text-primary-700 transition-colors hover:text-accent dark:text-primary-200 dark:hover:text-accent-light"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent dark:text-accent-light">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-primary-400 dark:text-primary-500">Email</span>
                  {PERSONAL.email}
                </span>
              </a>
              <div className="flex items-center gap-3 text-sm text-primary-700 dark:text-primary-200">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-success/10 text-success">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-primary-400 dark:text-primary-500">
                    Location
                  </span>
                  {PERSONAL.location}
                </span>
              </div>
            </div>

            <div className="mt-6 flex gap-3 border-t border-primary-200/60 pt-6 dark:border-white/10">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-primary-200/70 bg-white/60 text-primary-600 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-white/5 dark:text-primary-300 dark:hover:text-accent-light"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.a
            variants={fadeUp}
            href={PERSONAL.cvPath}
            download
            className="glass-card group flex items-center justify-between p-6 transition-all hover:-translate-y-1 hover:shadow-glow"
          >
            <div>
              <h3 className="text-base font-bold text-primary-900 dark:text-white">
                Download my CV
              </h3>
              <p className="text-sm text-primary-500 dark:text-primary-400">
                Full résumé in PDF format
              </p>
            </div>
            <ArrowUpRight className="h-6 w-6 text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-accent-light" />
          </motion.a>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          onSubmit={handleSubmit}
          className="glass-card p-7 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" htmlFor="name">
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Your full name"
                className="form-input"
              />
            </Field>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                className="form-input"
              />
            </Field>
          </div>

          <Field label="Subject" htmlFor="subject" className="mt-5">
            <input
              id="subject"
              type="text"
              value={form.subject}
              onChange={handleChange('subject')}
              placeholder="What’s this about?"
              className="form-input"
            />
          </Field>

          <Field label="Message" htmlFor="message" className="mt-5">
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange('message')}
              placeholder="Tell me about your project or opportunity…"
              className="form-input resize-none"
            />
          </Field>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg">
              <Send className="h-4 w-4" />
              Send Message
            </Button>
            <p role="status" aria-live="polite" className="sr-only">
              {sent ? 'Opening your email client.' : ''}
            </p>
            {sent && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-success"
              >
                <CheckCircle2 className="h-4 w-4" />
                Opening your email client…
              </motion.span>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-primary-700 dark:text-primary-200"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
