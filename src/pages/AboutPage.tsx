import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { contacts } from '../data/contacts';
import { SITE_URL } from '../data/site';

export default function AboutPage() {
  const { openModal } = useOutletContext<{ openModal: () => void }>();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'О компании СимфИнвестСтрой',
    url: `${SITE_URL}/o-kompanii`,
    mainEntity: {
      '@type': 'Organization',
      name: 'СимфИнвестСтрой',
      founder: contacts.owner,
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
        title="О компании — СимфИнвестСтрой"
        description="Ремонтная компания СимфИнвестСтрой в Симферополе: работаем по договору, фиксируем смету, даём гарантию 5 лет. Опыт и подход к ремонту под ключ."
        canonical={`${SITE_URL}/o-kompanii`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="pb-[46px] pt-[104px] md:pt-[128px]">
        <div className="container-site max-w-[820px]">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">О компании</span>
          </nav>

          <h1 className="mb-[16px] md:mb-[20px]">О компании СимфИнвестСтрой</h1>
          <p className="mb-[28px] text-[16px] leading-[1.7] text-body md:text-[17px]">
            СимфИнвестСтрой — ремонтная компания в Симферополе и Республике Крым. Делаем ремонт квартир, частных домов и коммерческих помещений под ключ: от замера и сметы до готового интерьера.
          </p>

          <div className="space-y-[26px] text-[15px] leading-[1.7] text-body md:text-[16px]">
            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">Наша история</h2>
              <p>Мы начинали с небольших отделочных работ и со временем выросли в команду, которая закрывает весь цикл ремонта: инженерия, черновая и чистовая отделка, материалы и сдача объекта. За это время накопили опыт по самым разным объектам Симферополя — от вторички и хрущёвок до новостроек и коммерческих помещений.</p>
            </div>

            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">Наш подход</h2>
              <p>Работаем по договору с фиксированной сметой. Стоимость и сроки согласуем до начала работ и не меняем в процессе. Оплата — по этапам, так вы всегда видите, за что платите. Материалы закупаем и доставляем сами, согласовывая их с заказчиком.</p>
            </div>

            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">Команда</h2>
              <p>У нас собственные бригады с прорабом. Каждый этап контролируем, а вы получаете отчёт по выполненным работам. Прораб на связи на протяжении всего проекта — можно задать вопрос в любой момент.</p>
            </div>

            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">Гарантии</h2>
              <p>На все ремонтные работы действует гарантия 5 лет. Если после сдачи выявится недостаток по нашей вине — исправим бесплатно. Гарантия фиксируется в договоре, а не на словах.</p>
            </div>

            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">Материалы</h2>
              <p>Работаем с проверенными брендами для черновой отделки, электрики и сантехники — KNAUF, ABB, BIOFA и другими. Материалы закупаем по смете, доставку и подъём на этаж организуем сами.</p>
            </div>

            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">География работы</h2>
              <p>Работаем по всему Симферополю — Киевский, Железнодорожный и Центральный районы, жилые комплексы «Крымский», «Предгорье», «Небеса», «Солнечный», — а также по Республике Крым. Выезд на замер по городу бесплатный.</p>
            </div>

            <div>
              <h2 className="mb-[8px] text-[20px] md:text-[24px]">Реквизиты</h2>
              <p className="text-ink">{contacts.owner}</p>
              <p className="text-muted">ИНН {contacts.inn}</p>
              <p className="text-muted">{contacts.address}</p>
            </div>
          </div>

          <div className="mt-[30px] rounded-[15px] bg-cream p-[24px] text-center md:p-[32px]">
            <p className="mb-[16px] text-[15px] font-bold text-ink md:text-[17px]">Хотите обсудить ремонт?</p>
            <button type="button" onClick={openModal} className="btn btn-primary">Оставить заявку</button>
          </div>
        </div>
      </section>
    </>
  );
}
