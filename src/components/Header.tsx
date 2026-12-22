import { useState, useEffect } from 'react';
import { contacts } from '../data/contacts';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  onOpenModal: () => void;
}

export default function Header({ onOpenModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/#about', label: 'О нас' },
    { href: '/#mision', label: 'Наша миссия' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 1. Верхняя панель с контактами и переключателем темы */}
      <div className="border-b border-white/10 bg-inverse/95 text-white/90 backdrop-blur-md">
        <div className="container-site flex items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${contacts.phone1Href}`}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <span className="text-lg">📞</span>
              <span className="hidden sm:inline font-bold">{contacts.phone1}</span>
              <span className="sm:hidden font-bold">Позвонить</span>
            </a>
            <a
              href={`tel:${contacts.phone2Href}`}
              className="hidden md:flex items-center gap-2 transition hover:text-white"
            >
              <span className="text-lg">📞</span>
              <span className="font-bold">{contacts.phone2}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline">{contacts.hours}</span>
            <ThemeToggle />
            <button
              onClick={onOpenModal}
              className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-accent/80 sm:text-sm"
            >
              Заявка
            </button>
          </div>
        </div>
      </div>

      {/* 2. Основная панель: светлая в светлой теме, тёмная — в тёмной */}
      <div
        className={`border-b border-line backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'bg-surface/95 shadow-md' : 'bg-surface/85'
        }`}
      >
        <div className="container-site flex items-center justify-between py-3">
          <a href="/" className="flex flex-shrink-0 items-center gap-3">
            <img
              src="/images/logo-dark-310x44.png"
              alt=""
              className="theme-logo-light h-10 w-auto"
            />
            <img
              src="/images/logo-inverse-310x44.png"
              alt=""
              className="theme-logo-dark h-10 w-auto"
            />
            <span className="text-lg font-black leading-tight text-ink">
              СимфИнвестСтрой
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="border-b border-transparent pb-1 font-bold text-ink transition hover:border-primary hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={onOpenModal}
              className="btn btn-secondary-outline text-base py-2 px-5"
            >
              Оставить заявку
            </button>
          </nav>

          <button
            className="p-2 text-3xl text-ink lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute top-full left-0 right-0 border-b border-line bg-surface shadow-xl lg:hidden"
        >
          <nav className="container-site flex flex-col py-4 gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-line py-3 font-bold text-ink transition hover:text-primary"
              >
                {l.label}
              </a>
            ))}

            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenModal();
              }}
              className="btn btn-primary mt-3"
            >
              Оставить заявку
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
