import { useEffect, useRef, type ReactNode } from 'react';

export function formatTaka(amount: number): string {
  return `৳${amount.toLocaleString('en-IN')}`;
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-line-light bg-card-light shadow-card dark:border-line-dark dark:bg-card-dark dark:shadow-card-dark ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-ink-light dark:text-ink-dark">{title}</h3>
        {subtitle && <p className="mt-0.5 text-sm text-muted-light dark:text-muted-dark">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Delivered: 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200',
    Pending: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    Cancelled: 'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300',
  };
  const dot: Record<string, string> = {
    Delivered: 'bg-brand-600',
    Pending: 'bg-amber-500',
    Cancelled: 'bg-red-500',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] ?? styles.Pending}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status] ?? dot.Pending}`} />
      {status}
    </span>
  );
}

export function useClickOutside(onOutside: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onOutside]);
  return ref;
}
