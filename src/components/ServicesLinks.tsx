import { Link } from 'react-router-dom';
import { services } from '../data/services';

export default function ServicesLinks() {
  return (
    <section id="services" className="bg-transparent py-16">
      <div className="container-site">
        <h2 className="mb-4 text-3xl font-black md:text-4xl">Услуги</h2>
        <p className="mb-10 max-w-2xl text-lg text-body">
          Ремонт квартир и коммерческих помещений в Симферополе — от
          косметического обновления до капитального ремонта под ключ.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/${service.slug}`}
              className="group rounded-card bg-white p-6 shadow-card transition-shadow hover:shadow-cardLg"
            >
              <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-primary">
                {service.navLabel}
              </h3>
              <p className="text-sm leading-relaxed text-body">
                {service.short}
              </p>
              <span className="mt-4 inline-block text-sm font-bold text-primary">
                Подробнее →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
