import Link from 'next/link';
import type { ReactNode } from 'react';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

/**
 * Breadcrumb - Navigasi breadcrumb dengan struktur semantik.
 * G-03: Breadcrumb ditampilkan di setiap halaman dalam.
 * Juga digunakan sebagai sumber JSON-LD BreadcrumbList di halaman.
 */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-body-sm">
      <ol className="flex flex-wrap items-center gap-2 text-ink-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-ink-muted">
                  /
                </span>
              )}

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-on-light transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={isLast ? 'text-on-light font-medium' : ''}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Helper untuk membuat JSON-LD BreadcrumbList dari items breadcrumb.
 */
export function BreadcrumbJsonLd({ items }: BreadcrumbProps): ReactNode {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href
        ? new URL(item.href, process.env.NEXT_PUBLIC_SITE_URL || 'https://kecamatan-jatisari.go.id').toString()
        : undefined,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
