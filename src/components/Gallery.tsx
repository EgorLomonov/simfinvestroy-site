import { useState } from 'react';
import { projects } from '../data/projects';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="projects" className="pb-[30px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Примеры наших работ</h2>

        <div className="grid gap-[12px] sm:grid-cols-2 md:grid-cols-3 md:gap-[15px]">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-[13px] bg-white shadow-soft"
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative grid h-[178px] w-full grid-cols-2 overflow-hidden md:h-[144px]"
                aria-label={`Открыть фото: ${p.title}`}
              >
                <img
                  src={p.before}
                  alt={`${p.title} — до`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full border-r-[3px] border-white object-cover"
                />
                <img
                  src={p.after}
                  alt={`${p.title} — после`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2 left-2.5 rounded-full bg-[#232320]/72 px-[11px] py-1 text-[11px] font-bold text-white">
                  До
                </span>
                <span className="absolute bottom-2 right-2.5 rounded-full bg-[#232320]/72 px-[11px] py-1 text-[11px] font-bold text-white">
                  После
                </span>
              </button>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <strong className="text-[12px] leading-[1.25] text-ink">
                  {p.title}
                </strong>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="text-[20px] leading-none text-ink"
                  aria-label="Открыть фото"
                >
                  →
                </button>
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
            src={projects[lightbox].after}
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
