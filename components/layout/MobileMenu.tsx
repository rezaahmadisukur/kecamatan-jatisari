'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import type { MenuItem } from '@/lib/types';
import { cn } from '@/lib/utils';

type MobileMenuProps = {
  items: MenuItem[];
  onClose: () => void;
};

/**
 * MobileMenu - Menu navigasi mobile dengan overlay.
 * Client Component karena perlu state dan event handlers.
 */
export function MobileMenu({ items, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  // Tutup menu dengan tombol Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden'; // Prevent scroll saat menu terbuka

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  // Fokus ke menu saat dibuka
  useEffect(() => {
    menuRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu panel */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        tabIndex={-1}
        className="fixed inset-y-0 right-0 w-full max-w-sm bg-canvas-light shadow-xl flex flex-col"
      >
        {/* Header menu */}
        <div className="flex items-center justify-between p-4 border-b border-hairline-light">
          <span className="text-heading-lg text-on-light">Menu</span>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-on-light hover:bg-surface-elevated transition-colors"
            aria-label="Tutup menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Daftar menu */}
        <nav className="flex-1 overflow-y-auto">
          <ul className="py-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'block px-6 py-4 text-body-lg text-on-light',
                    'hover:bg-surface-elevated transition-colors'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
