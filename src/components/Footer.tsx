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

const landingLinks: Array<[string, string]> = [
  ['/remont-odnokomnatnoj-kvartiry', 'Однокомнатная квартира'],
  ['/remont-dvuhkomnatnoj-kvartiry', 'Двухкомнатная квартира'],
  ['/remont-trehkomnatnoj-kvartiry', 'Трёхкомнатная квартира'],
  ['/remont-v-novostrojke', 'Ремонт в новостройке'],
  ['/remont-vtorichki', 'Вторичное жильё'],
  ['/remont-v-hrushhevke', 'Ремонт в хрущёвке'],
  ['/remont-vannoj', 'Ремонт ванной'],
  ['/remont-kuhni', 'Ремонт кухни'],
  ['/remont-sanuzla', 'Ремонт санузла'],
  ['/remont-balkona', 'Ремонт балкона'],
  ['/remont-spalni', 'Ремонт спальни'],
  ['/remont-gostinoj', 'Ремонт гостиной'],
  ['/remont-prihozhej', 'Ремонт прихожей'],
  ['/remont-pod-klyuch-cena', 'Цена ремонта под ключ'],
];

const blogLinks: Array<[string, string]> = [
  ['/blog/skolko-stoit-remont-kvartiry', 'Сколько стоит ремонт квартиры'],
  ['/blog/kosmeticheskij-ili-kapitalnyj-remont', 'Косметический или капитальный'],
  ['/blog/kak-vybrat-podryadchika', 'Как выбрать подрядчика'],
  ['/blog/chto-vhodit-v-smetu', 'Что входит в смету'],
  ['/blog/sroki-remonta-kvartiry', 'Сроки ремонта квартиры'],
  ['/blog/remont-v-novostrojke-pod-klyuch', 'Ремонт в новостройке'],
  ['/blog/remont-vtorichki-s-chego-nachat', 'Ремонт вторичного жилья'],
  ['/blog/kak-podgotovit-kvartiru-k-remontu', 'Подготовка к ремонту'],
  ['/blog/vybor-materialov-dlya-remonta', 'Выбор материалов'],
  ['/blog/etapy-remonta-kvartiry-pod-klyuch', 'Этапы ремонта под ключ'],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-soft pb-20 text-muted md:pb-0">
      <div className="container-site border-b border-line py-4">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo-dark-310x44.png"
            alt="СимфИнвестСтрой"
            className="h-8 w-auto"
          />
          <div>
            <div className="font-extrabold text-ink">СимфИнвестСтрой</div>
            <div className="text-xs text-muted">Ремонт под ключ в Симферополе и Крыму</div>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-8 py-8 md:grid-cols-3">
        <div>
          <h2 className="mb-3 text-sm font-bold text-ink">Связь с нами</h2>
          <ul className="space-y-2 text-[13px] font-bold">
            <li className="flex items-start gap-2.5">
              <MapPinIcon />
              <span className="text-ink">{contacts.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <PhoneIcon />
              <a href={`tel:${contacts.phone1Href}`} className="text-ink transition hover:text-primary">
                {contacts.phone1}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <PhoneIcon />
              <a href={`tel:${contacts.phone2Href}`} className="text-ink transition hover:text-primary">
                {contacts.phone2}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <ClockIcon />
              <span className="text-ink">{contacts.hours}</span>
            </li>
          </ul>
          <a
            href={`mailto:${contacts.email}`}
            className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold text-ink transition hover:text-primary"
          >
            <MailIcon />
            {contacts.email}
          </a>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-ink">Разделы</h2>
          <ul className="space-y-1.5 text-[13px] font-bold">
            <li><a href="/#services" className="text-ink transition hover:text-primary">Услуги</a></li>
            <li><a href="/#projects" className="text-ink transition hover:text-primary">Наши работы</a></li>
            <li><a href="/#advantages" className="text-ink transition hover:text-primary">Преимущества</a></li>
            <li><a href="/#process" className="text-ink transition hover:text-primary">Как мы работаем</a></li>
            <li><a href="/#calculator" className="text-ink transition hover:text-primary">Калькулятор</a></li>
            <li><a href="/#contact" className="text-ink transition hover:text-primary">Оставить заявку</a></li>
            <li><a href="/privacy" className="text-ink transition hover:text-primary">Политика конфиденциальности</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-ink">О компании</h2>
          <p className="text-[13px] leading-relaxed text-muted">
            Ремонт квартир, частных домов и коммерческих помещений под ключ в
            Симферополе и Республике Крым.
          </p>
          <p className="mt-3 text-[13px] font-bold text-ink">{contacts.owner}</p>
          <p className="text-xs text-muted">ИНН {contacts.inn}</p>
        </div>
      </div>

      <div className="border-t border-line py-4">
        <div className="container-site grid gap-5 md:grid-cols-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">Виды ремонта</span>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[12px]">
              {landingLinks.map(([href, label]) => (
                <li key={href}><a href={href} className="text-muted transition hover:text-primary">{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">Статьи</span>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[12px]">
              {blogLinks.map(([href, label]) => (
                <li key={href}><a href={href} className="text-muted transition hover:text-primary">{label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line py-3">
        <div className="container-site flex flex-col gap-1.5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} СимфИнвестСтрой. Все права защищены.</p>
          <a href="/privacy" className="transition hover:text-primary">
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  );
}
