import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

type Props = {
  compact?: boolean;
  className?: string;
  asLink?: boolean;
};

function LogoMark({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-yellow-400 to-brand-yellow-600 px-2.5 py-1 font-display text-sm font-extrabold tracking-tight text-slate-950 shadow-md ring-1 ring-brand-yellow-700/30">
        360
        <sup className="ml-0.5 text-xs font-bold">°</sup>
      </span>
      {!compact && (
        <span className="font-display text-base font-semibold leading-tight">
          <span className="text-brand-blue-700 dark:text-brand-blue-300">Viajes</span>{' '}
          <span className="text-muted-foreground">y Turismo</span>
        </span>
      )}
    </span>
  );
}

export function Logo({ compact, className, asLink = true }: Props) {
  if (!asLink) return <LogoMark compact={compact} className={className} />;
  return (
    <Link href="/" className="group inline-flex items-center transition-opacity hover:opacity-90">
      <LogoMark compact={compact} className={className} />
    </Link>
  );
}
