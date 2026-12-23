import { contacts } from '../data/contacts';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pb-[85px] pt-[17px] md:pb-[25px]">
      <div className="container-site">
        <div className="flex flex-col items-start gap-2 text-[11px] text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {year} СимфИнвестСтрой · Ремонт под ключ</span>
            <a href={`tel:${contacts.phone1Href}`} className="transition hover:text-ink">
              {contacts.phone1}
            </a>
            <a href={`mailto:${contacts.email}`} className="transition hover:text-ink">
              {contacts.email}
            </a>
            <span>ИНН {contacts.inn}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="/privacy" className="transition hover:text-ink">
              Политика конфиденциальности
            </a>
            <a href="#top" className="transition hover:text-ink">
              Наверх ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
