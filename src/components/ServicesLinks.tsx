import { Link } from 'react-router-dom';
import { services } from '../data/services';

export default function ServicesLinks() {
  return (
    <section id="services" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
          Наши услуги
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Ремонт квартир и коммерческих помещений в Симферополе — от
          косметического обновления до капитального ремонта под ключ.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/${service.slug}`}
              className="group overflow-hidden rounded-card border border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.navLabel}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <div className="font-bold text-ink transition-colors group-hover:text-primary">
                    {service.navLabel}
                  </div>
                  <div className="mt-1 text-sm text-muted line-clamp-2">
                    {service.short}
                  </div>
                </div>
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:translate-x-1">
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
