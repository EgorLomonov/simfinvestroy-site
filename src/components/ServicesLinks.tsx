import { Link } from 'react-router-dom';
import { services } from '../data/services';

export default function ServicesLinks() {
  const featured = services.filter((s) => s.featured);

  return (
    <section id="services" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
          Наши услуги
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Комплексные решения для жилых и коммерческих помещений.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((service) => (
            <Link
              key={service.slug}
              to={`/${service.slug}`}
              className="group overflow-hidden rounded-card border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.navLabel}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-ink">{service.navLabel}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.short}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary transition-colors group-hover:text-primary-dark">
                  Подробнее →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
