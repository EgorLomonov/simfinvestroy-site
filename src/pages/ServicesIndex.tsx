import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { services } from '../data/services';
import { SITE_URL } from '../data/site';

export default function ServicesIndex() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Услуги СимфИнвестСтрой',
    url: `${SITE_URL}/uslugi`,
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.navLabel,
      url: `${SITE_URL}/${s.slug}`,
    })),
  };

  return (
    <>
      <Seo
        title="Услуги по ремонту в Симферополе — СимфИнвестСтрой"
        description="Все услуги СимфИнвестСтрой в Симферополе: ремонт квартир, косметический и капитальный ремонт, коммерческие помещения, частные дома."
        canonical={`${SITE_URL}/uslugi`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="pb-[46px] pt-[104px] md:pt-[128px]">
        <div className="container-site">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Услуги</span>
          </nav>

          <h1 className="mb-[16px] md:mb-[20px]">Наши услуги</h1>
          <p className="mb-[28px] max-w-[640px] text-[16px] leading-[1.6] text-body md:text-[17px]">
            Выполняем ремонт под ключ в Симферополе и Республике Крым: от замера и сметы до готового интерьера.
          </p>

          <div className="grid gap-[15px] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/${s.slug}`}
                className="group overflow-hidden rounded-[15px] bg-white shadow-soft transition hover:-translate-y-0.5"
              >
                <div className="relative h-[190px] overflow-hidden md:h-[210px]">
                  <img
                    src={s.image}
                    alt={s.navLabel}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 md:p-5">
                  <h2 className="text-[16px] leading-tight md:text-[18px]">{s.navLabel}</h2>
                  <p className="mt-2 text-[13px] leading-[1.5] text-muted md:text-[14px]">{s.short}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[15px] font-bold text-primary">{s.price}</span>
                    <span className="text-[20px] leading-none text-ink" aria-hidden="true">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
