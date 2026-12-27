import { Helmet } from 'react-helmet-async';
import { Link, useOutletContext } from 'react-router-dom';
import Seo from '../components/Seo';
import HowWeWork from '../components/HowWeWork';
import { contacts } from '../data/contacts';
import { getService, services } from '../data/services';
import { serviceDetails } from '../data/serviceDetails';
import { SITE_URL } from '../data/site';

interface ServicePageProps {
  slug: string;
}

interface RootContext {
  openModal: () => void;
}

export default function ServicePage({ slug }: ServicePageProps) {
  const { openModal } = useOutletContext<RootContext>();
  const service = getService(slug);

  if (!service) return null;

  const serviceNode = {
    '@type': 'Service',
    name: service.h1,
    description: service.seoDescription,
    serviceType: service.navLabel,
    areaServed: 'Симферополь и Симферопольский район',
    url: `${SITE_URL}/${service.slug}`,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: 'СимфИнвестСтрой',
      telephone: '+79785414164',
      url: `${SITE_URL}/`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'улица Механизаторов, 66',
        addressLocality: 'Симферополь',
        addressCountry: 'RU',
      },
    },
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      serviceNode,
      {
        '@type': 'FAQPage',
        mainEntity: service.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Главная',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: service.navLabel,
            item: `${SITE_URL}/${service.slug}`,
          },
        ],
      },
    ],
  };

  const details = serviceDetails[service.slug];

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        canonical={`${SITE_URL}/${service.slug}`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <section className="pt-40 pb-16">
        <div className="container-site">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-body">
            <Link to="/" className="transition hover:text-primary">
              Главная
            </Link>
            <span>/</span>
            <Link to="/uslugi" className="transition hover:text-primary">Услуги</Link>
            <span>/</span>
            <span className="text-dark">{service.navLabel}</span>
          </nav>

          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="mb-4 text-3xl font-black leading-tight md:text-4xl lg:text-5xl">
                {service.h1}
              </h1>
              <p className="mb-6 text-lg text-body">{service.lead}</p>

              <div className="mb-2 text-2xl font-black text-primary">
                {service.price}
              </div>
              <p className="mb-8 text-sm text-body">{service.priceNote}</p>

              <div className="flex flex-wrap gap-3">
                <button onClick={openModal} className="btn btn-primary">
                  Оставить заявку
                </button>
                <a
                  href={`tel:${contacts.phone1Href}`}
                  className="btn btn-secondary-outline"
                >
                  Позвонить
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-card shadow-cardLg">
              <img
                src={service.image}
                alt={service.h1}
                loading="lazy"
                decoding="async"
                className="h-[240px] w-full object-cover md:h-[340px]"
              />
            </div>
          </div>
        </div>
      </section>

      {details && (
        <section className="py-16">
          <div className="container-site max-w-3xl">
            <h2 className="mb-6 text-2xl font-black md:text-3xl">
              Подробнее об услуге
            </h2>
            <div className="space-y-4 leading-relaxed text-body">
              {details.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mb-3 mt-8 text-xl font-bold text-dark">
              Что влияет на стоимость
            </h3>
            <ul className="space-y-2">
              {details.priceFactors.map((item) => (
                <li key={item} className="flex gap-3 text-body">
                  <span className="font-bold text-accent">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-light/80 py-16">
        <div className="container-site">
          <h2 className="mb-6 text-2xl font-black md:text-3xl">
            Что входит в услугу
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3 text-dark">
                <span className="font-bold text-accent">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowWeWork />

      <section className="py-16">
        <div className="container-site max-w-3xl">
          <h2 className="mb-6 text-2xl font-black md:text-3xl">
            Частые вопросы
          </h2>
          <div className="space-y-3">
            {service.faq.map((item) => (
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

      <section className="pb-16">
        <div className="container-site">
          <h2 className="mb-6 text-2xl font-black md:text-3xl">
            Другие услуги
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <Link
                  key={item.slug}
                  to={`/${item.slug}`}
                  className="rounded-card border border-light bg-white p-5 shadow-card transition-shadow hover:shadow-cardLg"
                >
                  <h3 className="mb-2 font-bold">{item.navLabel}</h3>
                  <p className="text-sm text-body">{item.short}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <div className="rounded-card bg-dark p-8 text-center text-white md:p-12">
            <h2 className="mb-3 text-2xl font-black text-white md:text-3xl">
              Нужен ремонт?
            </h2>
            <p className="mx-auto max-w-2xl text-white/80">
              Оставьте заявку — приедем на бесплатный замер и рассчитаем
              стоимость в течение 24 часов.
            </p>
            <button onClick={openModal} className="btn btn-primary mt-6">
              Оставить заявку
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
