import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg border border-primary-200/80 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600 transition-colors',
        'dark:border-white/10 dark:bg-white/5 dark:text-primary-300',
        className,
      )}
    >
      {children}
    </span>
  );
}
