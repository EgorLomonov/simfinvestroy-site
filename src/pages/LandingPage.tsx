import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { contacts } from '../data/contacts';
import { getLandingPage } from '../data/landingPages';
import ServicesNav from '../components/ServicesNav';
import { SITE_URL } from '../data/site';

export default function LandingPage({ slug }: { slug: string }) {
  const page = getLandingPage(slug);
  const [open, setOpen] = useState<number | null>(0);
  const { openModal } = useOutletContext<{ openModal: () => void }>();

  if (!page) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.h1,
        description: page.seoDescription,
        areaServed: 'Симферополь и Республика Крым',
        url: `${SITE_URL}/${page.slug}`,
        provider: {
          '@type': 'LocalBusiness',
          name: 'СимфИнвестСтрой',
          image: `${SITE_URL}/images/logo-dark-310x44.png`,
          telephone: contacts.phone1,
          email: contacts.email,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Симферополь',
            streetAddress: contacts.address,
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.shortName, item: `${SITE_URL}/${page.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <Seo
        title={page.seoTitle}
        description={page.seoDescription}
        canonical={`${SITE_URL}/${page.slug}`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="pb-[46px] pt-[104px] md:pt-[128px]">
        <div className="container-site">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <Link to="/uslugi" className="transition hover:text-primary">Услуги</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{page.shortName}</span>
          </nav>
          <div className="grid items-center gap-[28px] md:grid-cols-2 md:gap-[40px]">
            <div>
              <h1 className="mb-[16px] md:mb-[20px]">{page.h1}</h1>
              <p className="mb-[24px] text-[16px] leading-[1.6] text-body md:mb-[28px] md:text-[17px]">
                {page.lead}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-[22px] font-extrabold text-ink md:text-[28px]">{page.price}</span>
                <button type="button" onClick={openModal} className="btn btn-primary">Оставить заявку</button>
                <a href={`tel:${contacts.phone1Href}`} className="btn btn-light">Позвонить</a>
              </div>
              <p className="mt-[14px] text-[13px] text-muted md:text-[14px]">{page.priceNote}</p>
            </div>
            <div className="overflow-hidden rounded-[15px] shadow-soft">
              <img
                src={page.image}
                alt={page.h1}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[46px]">
        <div className="container-site grid gap-[30px] md:grid-cols-[1.25fr_1fr] md:gap-[46px]">
          <div className="space-y-[16px] text-[15px] leading-[1.7] text-body md:text-[16px]">
            {page.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="rounded-[15px] bg-cream p-[22px] md:p-[28px]">
            <h2 className="mb-[14px] text-[18px] md:text-[20px]">Что входит в услугу</h2>
            <ul className="space-y-[11px]">
              {page.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-ink md:text-[15px]">
                  <span className="mt-[2px] flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-primary/15 text-[11px] text-primary">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-[46px]">
        <div className="container-site">
          <h2 className="mb-[16px] md:mb-[20px]">Частые вопросы</h2>
          <div className="divide-y divide-line border-y border-line">
            {page.faq.map((item, index) => (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpen(open === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-[16px] text-left text-[15px] font-bold text-ink md:text-[17px]"
                  aria-expanded={open === index}
                >
                  {item.question}
                  <span className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full border border-line text-[18px] text-ink transition-transform" style={{ transform: open === index ? 'rotate(45deg)' : 'none' }}>
                    +
                  </span>
                </button>
                {open === index && (
                  <p className="pb-[16px] text-[14px] leading-[1.6] text-body md:text-[15px]">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-[30px]">
        <div className="container-site">
          <ServicesNav />
          <div className="mt-[24px] rounded-[15px] bg-cream p-[24px] text-center md:p-[38px]">
            <h2 className="mb-[10px] md:mb-[12px]">Нужен ремонт?</h2>
            <p className="mx-auto mb-[20px] max-w-[480px] text-[14px] text-body md:text-[15px]">
              Оставьте заявку — приедем на бесплатный замер и рассчитаем стоимость в течение 24 часов.
            </p>
            <button type="button" onClick={openModal} className="btn btn-primary">Оставить заявку</button>
          </div>
        </div>
      </section>
    </>
  );
}
