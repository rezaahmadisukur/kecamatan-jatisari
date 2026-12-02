import Link from 'next/link';
import type { MenuItem } from '@/lib/types';
import { cn } from '@/lib/utils';

type NavMenuProps = {
  items: MenuItem[];
};

/**
 * NavMenu - Menu navigasi desktop.
 * Merender daftar link horizontal dari struktur menu di site.ts.
 */
export function NavMenu({ items }: NavMenuProps) {
  return (
    <nav className="hidden lg:block" aria-label="Menu utama">
      <ul className="flex items-center gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={cn(
                'nav-link inline-flex items-center h-16 px-4',
                'hover:text-on-light transition-colors'
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
