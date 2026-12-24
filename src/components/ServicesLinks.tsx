import { Link } from 'react-router-dom';
import { services, type ServiceData } from '../data/services';

const order = ['remont-kvartir', 'remont-domov', 'remont-ofisov'];

const icons: Record<string, React.ReactNode> = {
  'remont-kvartir': (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[26px] w-[26px] md:h-[30px] md:w-[30px]" aria-hidden="true">
      <rect x="5" y="3" width="22" height="26" rx="2" />
      <path d="M11 8h3v3h-3zm7 0h3v3h-3zm-7 7h3v3h-3zm7 0h3v3h-3zm-7 7h3v7h-3zm7-7h3v3h-3" />
    </svg>
  ),
  'remont-domov': (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[26px] w-[26px] md:h-[30px] md:w-[30px]" aria-hidden="true">
      <path d="m3 15 13-11 13 11M7 13v15h18V13M13 28v-9h6v9" />
    </svg>
  ),
  'remont-ofisov': (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[26px] w-[26px] md:h-[30px] md:w-[30px]" aria-hidden="true">
      <rect x="3" y="10" width="26" height="18" rx="2" />
      <path d="M11 10V6h10v4M3 17h26M13 17v4h6v-4" />
    </svg>
  ),
};

export default function ServicesLinks() {
  const featured = order
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is ServiceData => Boolean(s));

  return (
    <section id="services" className="pt-[27px] pb-[32px]">
      <div className="container-site">
        <h2 className="mb-[14px] md:mb-[17px]">Наши услуги</h2>

        <div className="grid gap-[11px] md:grid-cols-3 md:gap-[15px]">
          {featured.map((service) => (
            <Link
              key={service.slug}
              to={`/${service.slug}`}
              className="group relative h-[220px] overflow-hidden rounded-[13px] bg-cream shadow-soft md:h-[280px] md:rounded-[15px]"
            >
              <img
                src={service.image}
                alt={service.navLabel}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  service.slug === 'remont-ofisov' ? 'object-[center_60%]' : ''
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 flex min-h-[66px] items-center gap-2.5 bg-gradient-to-t from-[#faf8f3]/95 via-[#faf8f3]/55 to-transparent px-[11px] py-[9px] md:min-h-[82px] md:gap-[15px] md:px-[17px] md:py-[12px]">
                <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-[11px] bg-white text-primary shadow-sm md:h-[48px] md:w-[48px] md:rounded-[13px]">
                  {icons[service.slug]}
                </span>
                <h3 className="max-w-[210px] text-[15px] text-ink md:max-w-[235px] md:text-[18px]">
                  {service.navLabel}
                </h3>
                <span className="ml-auto flex h-[32px] w-[32px] flex-none items-center justify-center rounded-full bg-white text-[20px] text-ink shadow-sm md:h-[38px] md:w-[38px] md:text-[23px]">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
