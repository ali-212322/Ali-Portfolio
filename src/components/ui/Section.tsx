import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({ id, children, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('section-padding scroll-mt-20', className)}>
      <div className={cn('container', containerClassName)}>{children}</div>
    </section>
  );
}
