import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { contacts } from '../data/contacts';
import { SITE_URL } from '../data/site';

export default function ContactsPage() {
  const { openModal } = useOutletContext<{ openModal: () => void }>();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Контакты — СимфИнвестСтрой',
    url: `${SITE_URL}/kontakty`,
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'СимфИнвестСтрой',
      telephone: contacts.phone1,
      email: contacts.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Симферополь',
        streetAddress: contacts.address,
      },
    },
  };

  return (
    <>
      <Seo
        title="Контакты — СимфИнвестСтрой"
        description="Контакты ремонтной компании СимфИнвестСтрой в Симферополе: адрес, телефоны, часы работы. Бесплатный выезд замерщика."
        canonical={`${SITE_URL}/kontakty`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="pb-[46px] pt-[104px] md:pt-[128px]">
        <div className="container-site max-w-[820px]">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Контакты</span>
          </nav>

          <h1 className="mb-[24px] md:mb-[28px]">Контакты</h1>

          <div className="grid gap-[20px] md:grid-cols-2 md:gap-[30px]">
            <div className="space-y-[14px] text-[15px] leading-[1.6] text-body md:text-[16px]">
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Адрес</div>
                <div className="font-bold text-ink">{contacts.address}</div>
                <a className="text-sm text-primary underline" href="https://yandex.ru/maps/?text=Симферополь, ул. Механизаторов, 66" target="_blank" rel="noopener noreferrer">Открыть на карте</a>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Телефоны</div>
                <a href={`tel:${contacts.phone1Href}`} className="block font-bold text-ink transition hover:text-primary">{contacts.phone1}</a>
                <a href={`tel:${contacts.phone2Href}`} className="block font-bold text-ink transition hover:text-primary">{contacts.phone2}</a>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Электронная почта</div>
                <a href={`mailto:${contacts.email}`} className="font-bold text-ink transition hover:text-primary">{contacts.email}</a>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Режим работы</div>
                <div className="font-bold text-ink">{contacts.hours}</div>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Реквизиты</div>
                <div className="text-ink">{contacts.owner}</div>
                <div className="text-muted">ИНН {contacts.inn}</div>
              </div>
            </div>

            <div className="rounded-[15px] bg-cream p-[24px] md:p-[28px]">
              <h2 className="mb-[10px] text-[18px] md:text-[20px]">Бесплатный выезд замерщика</h2>
              <p className="mb-[16px] text-[14px] leading-[1.6] text-body md:text-[15px]">
                Приедем в удобное время, осмотрим объект, составим смету и ответим на вопросы.
              </p>
              <button type="button" onClick={openModal} className="btn btn-primary">Оставить заявку</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
