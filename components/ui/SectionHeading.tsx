import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
};

/**
 * Komponen SectionHeading untuk heading section yang konsisten.
 * Menggunakan design tokens dari globals.css.
 */
export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-8',
        align === 'center' && 'text-center',
        className
      )}
    >
      <h2 className="text-display-lg text-on-light mb-2">{title}</h2>
      {subtitle && (
        <p className="text-body-lg text-ink-muted">{subtitle}</p>
      )}
    </div>
  );
}
