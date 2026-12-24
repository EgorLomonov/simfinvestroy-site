import { contacts } from '../data/contacts';

const iconClass = 'mt-0.5 h-5 w-5 flex-shrink-0 text-primary';

function MapPinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-soft pb-20 text-muted md:pb-0">
      <div className="container-site border-b border-line py-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo-dark-310x44.png"
            alt="СимфИнвестСтрой"
            className="h-9 w-auto"
          />
          <div>
            <div className="font-extrabold text-ink">СимфИнвестСтрой</div>
            <div className="text-xs text-muted">
              Ремонт квартир, домов и коммерческих помещений в Симферополе и
              Крыму
            </div>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 className="mb-4 text-base font-bold text-ink">Связь с нами</h2>
          <ul className="space-y-3 text-sm font-bold">
            <li className="flex items-start gap-3">
              <MapPinIcon />
              <span className="text-ink">{contacts.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <PhoneIcon />
              <a href={`tel:${contacts.phone1Href}`} className="text-ink transition hover:text-primary">
                {contacts.phone1}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <PhoneIcon />
              <a href={`tel:${contacts.phone2Href}`} className="text-ink transition hover:text-primary">
                {contacts.phone2}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <ClockIcon />
              <span className="text-ink">{contacts.hours}</span>
            </li>
          </ul>
          <a
            href={`mailto:${contacts.email}`}
            className="mt-4 inline-flex items-center gap-2 text-base font-bold text-ink transition hover:text-primary"
          >
            <MailIcon />
            {contacts.email}
          </a>
          {(contacts.whatsapp || contacts.telegram) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {contacts.whatsapp && (
                <a href={contacts.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-1.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary">
                  WhatsApp
                </a>
              )}
              {contacts.telegram && (
                <a href={contacts.telegram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-1.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary">
                  Telegram
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-ink">Разделы</h2>
          <ul className="space-y-2 text-sm font-bold">
            <li><a href="/#services" className="text-ink transition hover:text-primary">Услуги</a></li>
            <li><a href="/#projects" className="text-ink transition hover:text-primary">Наши работы</a></li>
            <li><a href="/#advantages" className="text-ink transition hover:text-primary">Преимущества</a></li>
            <li><a href="/#process" className="text-ink transition hover:text-primary">Как мы работаем</a></li>
            <li><a href="/#calculator" className="text-ink transition hover:text-primary">Калькулятор</a></li>
            <li><a href="/privacy" className="text-ink transition hover:text-primary">Политика конфиденциальности</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-ink">Виды ремонта</h2>
          <ul className="space-y-2 text-sm font-bold">
            <li><a href="/remont-odnokomnatnoj-kvartiry" className="text-ink transition hover:text-primary">Ремонт однокомнатной квартиры</a></li>
            <li><a href="/remont-dvuhkomnatnoj-kvartiry" className="text-ink transition hover:text-primary">Ремонт двухкомнатной квартиры</a></li>
            <li><a href="/remont-trehkomnatnoj-kvartiry" className="text-ink transition hover:text-primary">Ремонт трёхкомнатной квартиры</a></li>
            <li><a href="/remont-v-novostrojke" className="text-ink transition hover:text-primary">Ремонт в новостройке</a></li>
            <li><a href="/remont-vtorichki" className="text-ink transition hover:text-primary">Ремонт вторичного жилья</a></li>
            <li><a href="/remont-v-hrushhevke" className="text-ink transition hover:text-primary">Ремонт в хрущёвке</a></li>
            <li><a href="/remont-vannoj" className="text-ink transition hover:text-primary">Ремонт ванной</a></li>
            <li><a href="/remont-kuhni" className="text-ink transition hover:text-primary">Ремонт кухни</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-ink">О компании</h2>
          <p className="text-sm leading-relaxed text-muted">
            Ремонт квартир, частных домов и коммерческих помещений под ключ в
            Симферополе и Республике Крым.
          </p>
          <p className="mt-6 text-sm font-bold text-ink">{contacts.owner}</p>
          <p className="text-xs text-muted">ИНН {contacts.inn}</p>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-ink">Статьи</h2>
          <ul className="space-y-2 text-sm font-bold">
            <li><a href="/blog/skolko-stoit-remont-kvartiry" className="text-ink transition hover:text-primary">Сколько стоит ремонт квартиры</a></li>
            <li><a href="/blog/kosmeticheskij-ili-kapitalnyj-remont" className="text-ink transition hover:text-primary">Косметический или капитальный ремонт</a></li>
            <li><a href="/blog/kak-vybrat-podryadchika" className="text-ink transition hover:text-primary">Как выбрать подрядчика</a></li>
            <li><a href="/blog/chto-vhodit-v-smetu" className="text-ink transition hover:text-primary">Что входит в смету</a></li>
            <li><a href="/blog/sroki-remonta-kvartiry" className="text-ink transition hover:text-primary">Сроки ремонта квартиры</a></li>
            <li><a href="/blog/remont-v-novostrojke-pod-klyuch" className="text-ink transition hover:text-primary">Ремонт в новостройке</a></li>
            <li><a href="/blog/remont-vtorichki-s-chego-nachat" className="text-ink transition hover:text-primary">Ремонт вторичного жилья</a></li>
            <li><a href="/blog/kak-podgotovit-kvartiru-k-remontu" className="text-ink transition hover:text-primary">Подготовка к ремонту</a></li>
            <li><a href="/blog/vybor-materialov-dlya-remonta" className="text-ink transition hover:text-primary">Выбор материалов</a></li>
            <li><a href="/blog/etapy-remonta-kvartiry-pod-klyuch" className="text-ink transition hover:text-primary">Этапы ремонта под ключ</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-4">
        <div className="container-site flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} СимфИнвестСтрой. Все права защищены.</p>
          <a href="/privacy" className="transition hover:text-primary">
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  );
}
