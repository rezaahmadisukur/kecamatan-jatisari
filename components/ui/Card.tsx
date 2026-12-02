import type { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
  href?: string;
};

/**
 * Komponen Card untuk menampilkan konten dalam kotak.
 * Bisa render sebagai <div> biasa atau <Link> jika ada href.
 */
export function Card({ children, className, title, description, href }: CardProps) {
  const content = (
    <>
      {title && (
        <h3 className="text-heading-lg text-on-light mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-body-md text-ink-muted mb-4">{description}</p>
      )}
      {children}
    </>
  );

  const classes = cn(
    'bg-surface-elevated p-6 transition-colors duration-200',
    'hover:bg-surface-raised',
    className
  );

  if (href) {
    return (
      <Link href={href} className={cn(classes, 'block')}> 
        {content}
      </Link>
    );
  }

  return <div className={classes}>{content}</div>;
}
