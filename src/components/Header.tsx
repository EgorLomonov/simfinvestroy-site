import { useState } from 'react';
import { contacts } from '../data/contacts';
import { services } from '../data/services';
import { blogPosts } from '../data/blogPosts';

function WhatsAppGlyph() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function TelegramGlyph() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0Zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635Z" />
    </svg>
  );
}

function BurgerGlyph() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
      <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export default function Header({ onOpenModal }: { onOpenModal: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 h-[66px] border-b border-[#eeece7] bg-white md:h-[74px]">
        <div className="container-site flex h-full items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5 md:gap-[13px]">
            <img
              src="/images/logo-dark-310x44.png"
              alt="СимфИнвестСтрой"
              className="h-[35px] w-auto md:h-[43px]"
            />
            <span className="hidden min-[400px]:flex flex-col leading-none">
              <span className="whitespace-nowrap text-[15px] font-extrabold tracking-[-0.055em] text-ink md:text-[22px]">
                СимфИнвестСтрой
              </span>
              <span className="mt-[3px] text-[8px] font-semibold uppercase tracking-[0.13em] text-muted md:mt-[5px] md:text-[10px]">
                Ремонт под ключ
              </span>
            </span>
          </a>

          <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex">
            <a href="/uslugi" className="text-[13px] font-semibold text-ink transition hover:text-primary">Услуги</a>
            <a href="/ceny" className="text-[13px] font-semibold text-ink transition hover:text-primary">Цены</a>
            <a href="/#projects" className="text-[13px] font-semibold text-ink transition hover:text-primary">Работы</a>
            <a href="/stati" className="text-[13px] font-semibold text-ink transition hover:text-primary">Статьи</a>
            <a href="/o-kompanii" className="text-[13px] font-semibold text-ink transition hover:text-primary">О компании</a>
            <a href="/kontakty" className="text-[13px] font-semibold text-ink transition hover:text-primary">Контакты</a>
          </nav>

          <div className="flex items-center gap-2.5 md:gap-6">
            <a
              href={`tel:${contacts.phone1Href}`}
              className="shrink-0 whitespace-nowrap text-[12px] font-extrabold text-ink transition hover:text-primary sm:text-[15px] md:text-[18px]"
            >
              {contacts.phone1}
            </a>

            {contacts.whatsapp && (
              <a
                href={contacts.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-[29px] w-[29px] items-center justify-center rounded-full bg-[#20bd69] text-white md:h-[36px] md:w-[36px]"
              >
                <WhatsAppGlyph />
              </a>
            )}
            {contacts.telegram && (
              <a
                href={contacts.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-[29px] w-[29px] items-center justify-center rounded-full bg-[#2b9bd7] text-white md:h-[36px] md:w-[36px]"
              >
                <TelegramGlyph />
              </a>
            )}

            <button type="button" onClick={onOpenModal} className="btn btn-primary hidden h-11 min-w-[150px] sm:inline-flex">
              Оставить заявку
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Открыть меню"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            >
              <BurgerGlyph />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[1400] overflow-y-auto bg-white lg:hidden">
          <div className="sticky top-0 flex items-center justify-between border-b border-line bg-white px-4 py-3">
            <span className="text-[16px] font-extrabold text-ink">Меню</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Закрыть меню"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-[18px] leading-none text-ink"
            >
              ✕
            </button>
          </div>

          <nav className="px-4 py-4" onClick={() => setMenuOpen(false)}>
            <div className="space-y-1 border-b border-line pb-3">
              <a href="/uslugi" className="block py-2 text-[16px] font-bold text-ink">Услуги</a>
              <a href="/ceny" className="block py-2 text-[16px] font-bold text-ink">Цены</a>
              <a href="/#projects" className="block py-2 text-[16px] font-bold text-ink">Работы</a>
              <a href="/stati" className="block py-2 text-[16px] font-bold text-ink">Статьи</a>
              <a href="/o-kompanii" className="block py-2 text-[16px] font-bold text-ink">О компании</a>
              <a href="/kontakty" className="block py-2 text-[16px] font-bold text-ink">Контакты</a>
            </div>

            <div className="py-3">
              <div className="mb-1 text-[12px] font-semibold uppercase tracking-wider text-muted">Услуги</div>
              {services.map((s) => (
                <a key={s.slug} href={`/${s.slug}`} className="block py-1.5 text-[15px] text-ink transition hover:text-primary">
                  {s.navLabel}
                </a>
              ))}
            </div>

            <div className="py-3">
              <div className="mb-1 text-[12px] font-semibold uppercase tracking-wider text-muted">Статьи</div>
              {blogPosts.map((b) => (
                <a key={b.slug} href={`/blog/${b.slug}`} className="block py-1.5 text-[15px] text-ink transition hover:text-primary">
                  {b.title}
                </a>
              ))}
            </div>

            <button type="button" onClick={onOpenModal} className="btn btn-primary mt-3 w-full">
              Оставить заявку
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
