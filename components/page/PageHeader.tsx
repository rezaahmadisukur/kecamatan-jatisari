import { Container } from '@/components/ui/Container';
import { Breadcrumb, BreadcrumbJsonLd } from '@/components/page/Breadcrumb';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  breadcrumb: BreadcrumbItem[];
};

/**
 * PageHeader - Banner judul halaman dengan breadcrumb.
 * G-03: Banner judul dan breadcrumb ditampilkan di setiap halaman dalam.
 * Setiap halaman harus memiliki satu h1 yang ada di PageHeader ini.
 */
export function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-surface-elevated border-b border-hairline-light">
      <Container className="py-8">
        {/* Breadcrumb */}
        <div className="mb-4">
          <Breadcrumb items={breadcrumb} />
          <BreadcrumbJsonLd items={breadcrumb} />
        </div>

        {/* Judul halaman */}
        <h1 className="text-display-md text-on-light mb-2">{title}</h1>

        {/* Subtitle opsional */}
        {subtitle && (
          <p className="text-body-lg text-ink-muted">{subtitle}</p>
        )}
      </Container>
    </section>
  );
}
