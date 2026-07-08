/**
 * Lightweight className combiner — joins truthy class strings.
 * Avoids an extra dependency while keeping component code clean.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
