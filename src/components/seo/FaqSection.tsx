import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqSchema, type FaqItem } from "@/lib/seo";

/** Visible Q&A section paired with FAQPage JSON-LD for SEO and Answer Engine Optimization. */
export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Quick answers about verified promo codes, savings, and offers on cheaperbox.com.",
  faqs,
}: {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
}) {
  return (
    <section className="border-t border-line bg-surface py-12">
      <JsonLd data={buildFaqSchema(faqs)} />
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink">{title}</h2>
          <p className="mt-1.5 text-sm text-body">{subtitle}</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-[var(--radius-card)] border border-line bg-canvas p-5"
            >
              <h3 className="text-base font-bold text-ink">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
