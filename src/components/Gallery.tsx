import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Ремонт квартиры',
    type: 'Квартира',
    desc: 'Комплексный ремонт и отделка жилой квартиры под ключ.',
    image: '/images/gallery-1-1200x800-original.webp',
  },
  {
    id: 2,
    title: 'Ремонт частного дома',
    type: 'Частный дом',
    desc: 'Отделка и ремонт частного дома с инженерными работами.',
    image: '/images/gallery-3-1200x800-original.webp',
  },
  {
    id: 3,
    title: 'Ремонт коммерческого помещения',
    type: 'Коммерческое помещение',
    desc: 'Ремонт офиса с зонированием, электрикой и освещением.',
    image: '/images/gallery-4-1200x800-original.webp',
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
          Наши работы
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Результаты, за которыми стоит качество исполнения.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-card border border-line bg-white shadow-soft"
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden"
                aria-label={`Открыть фото: ${p.title}`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-ink">
                  DEMO
                </span>
              </button>
              <div className="p-5">
                <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                <dl className="mt-3 space-y-1 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Тип объекта</dt>
                    <dd className="font-semibold text-ink">{p.type}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">Площадь</dt>
                    <dd className="font-semibold text-ink">уточняется</dd>
                  </div>
                </dl>
                <p className="mt-3 text-sm text-muted">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#lead" className="btn btn-primary">
            Обсудить мой проект
          </a>
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Закрыть"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 text-3xl leading-none text-white"
          >
            ✕
          </button>
          <button
            type="button"
            aria-label="Предыдущее"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + projects.length - 1) % projects.length);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-4xl leading-none text-white"
          >
            ‹
          </button>
          <img
            src={projects[lightbox].image}
            alt={projects[lightbox].title}
            className="max-h-[85vh] max-w-full rounded-card"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Следующее"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % projects.length);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-4xl leading-none text-white"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
