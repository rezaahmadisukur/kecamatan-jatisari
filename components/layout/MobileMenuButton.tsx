'use client';

import { useState } from 'react';
import { MobileMenu } from './MobileMenu';
import { getSiteConfig } from '@/lib/content';

/**
 * MobileMenuButton - Tombol hamburger untuk membuka menu mobile.
 * Client Component karena perlu state untuk toggle menu.
 */
export function MobileMenuButton() {
  const [isOpen, setIsOpen] = useState(false);
  const site = getSiteConfig();

  return (
    <>
      <button
        type="button"
        className="lg:hidden p-2 text-on-light hover:bg-surface-elevated transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {isOpen && (
        <MobileMenu items={site.menu} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
