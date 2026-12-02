import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'main';
};

/**
 * Container dengan lebar maksimum dan padding horizontal responsif.
 * Digunakan sebagai wrapper utama untuk konten halaman agar konsisten
 * di seluruh situs.
 */
export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8',
        className
      )}
    >
      {children}
    </Component>
  );
}
