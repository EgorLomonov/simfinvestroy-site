import { Link } from 'react-router-dom';
import { services } from '../data/services';

export default function ServicesGrid() {
  return (
    <section id="services" className="pb-[30px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Наши услуги</h2>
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
                <h3 className="text-[16px] leading-tight md:text-[18px]">{s.navLabel}</h3>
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
  );
}
