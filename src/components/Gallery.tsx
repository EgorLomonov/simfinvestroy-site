import { useState } from 'react';

const projects = [
  { id: 1, title: 'Ремонт квартиры', image: '/images/gallery-1-1200x800-original.webp' },
  { id: 2, title: 'Ремонт частного дома', image: '/images/gallery-3-1200x800-original.webp' },
  { id: 3, title: 'Ремонт коммерческого помещения', image: '/images/gallery-4-1200x800-original.webp' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="projects" className="pb-[30px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Примеры наших работ</h2>

        <div className="grid gap-[12px] md:grid-cols-3 md:gap-[15px]">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-[13px] bg-white shadow-soft"
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block h-[178px] w-full overflow-hidden md:h-[144px]"
                aria-label={`Открыть фото: ${p.title}`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <strong className="text-[12px] leading-[1.25] text-ink">{p.title}</strong>
                <span className="text-[20px] text-ink" aria-hidden="true">
                  →
                </span>
              </div>
            </article>
          ))}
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
            className="max-h-[85vh] max-w-full rounded-xl"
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
