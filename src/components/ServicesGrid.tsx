import { Link } from 'react-router-dom';
import { services } from '../data/services';

export default function ServicesGrid() {
  return (
    <section id="services" className="pb-[30px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Наши услуги</h2>
        <div className="grid grid-cols-2 gap-[12px] md:gap-[15px] lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              to={`/${s.slug}`}
              className="group overflow-hidden rounded-[15px] bg-white shadow-soft transition hover:-translate-y-0.5"
            >
              <div className="relative h-[110px] overflow-hidden md:h-[210px]">
                <img
                  src={s.image}
                  alt={s.navLabel}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3 md:p-5">
                <h3 className="text-[13px] leading-tight md:text-[18px]">{s.navLabel}</h3>
                <p className="mt-2 hidden text-[13px] leading-[1.5] text-muted md:block md:text-[14px]">{s.short}</p>
                <div className="mt-2 flex items-center justify-between md:mt-3">
                  <span className="text-[13px] font-bold text-primary md:text-[15px]">{s.price}</span>
                  <span className="text-[16px] leading-none text-ink md:text-[20px]" aria-hidden="true">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
