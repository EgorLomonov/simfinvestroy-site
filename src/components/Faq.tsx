import { Helmet } from 'react-helmet-async';
import { faqItems } from '../data/faq';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="py-16">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>
      <div className="container-site max-w-3xl">
        <h2 className="mb-6 text-2xl font-black md:text-3xl">
          Частые вопросы
        </h2>

        <div className="space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-card border border-light bg-white p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-dark [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="text-xl text-primary transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-body">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
