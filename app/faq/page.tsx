import type { Metadata } from 'next';
import { getAllFaq } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Pertanyaan yang sering diajukan tentang layanan dan informasi Kecamatan Jatisari.',
};

export default function FaqPage() {
  const faqList = getAllFaq();

  // Kelompokkan FAQ berdasarkan kategori
  const groupedFaqs = faqList.reduce((acc, faq) => {
    const kategori = faq.kategori || 'Umum';
    if (!acc[kategori]) {
      acc[kategori] = [];
    }
    acc[kategori].push(faq);
    return acc;
  }, {} as Record<string, typeof faqList>);

  return (
    <>
      <PageHeader
        title="Pertanyaan Umum"
        subtitle="Jawaban untuk pertanyaan yang sering diajukan"
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'FAQ' },
        ]}
      />

      <section className="py-16">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            {Object.entries(groupedFaqs).map(([kategori, faqs]) => (
              <div key={kategori}>
                <h2 className="text-display-sm text-on-light mb-6 pb-3 border-b-2 border-primary">
                  {kategori}
                </h2>
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <details
                      key={index}
                      className="group bg-surface-elevated p-6 rounded-lg"
                    >
                      <summary className="flex items-center justify-between cursor-pointer list-none">
                        <h3 className="text-heading-md text-on-light pr-8">
                          {faq.pertanyaan}
                        </h3>
                        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-primary transition-transform group-open:rotate-180">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </summary>
                      <div className="mt-4 pt-4 border-t border-hairline-light">
                        <p className="text-body-md text-ink-muted leading-relaxed">
                          {faq.jawaban}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
