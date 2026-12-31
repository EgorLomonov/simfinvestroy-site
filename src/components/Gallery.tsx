import { useState } from 'react';
import { projects } from '../data/projects';

const INITIAL_COUNT = 9;

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [lightboxId, setLightboxId] = useState<number | null>(null);

  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const lightboxIndex = lightboxId === null ? -1 : projects.findIndex((p) => p.id === lightboxId);
  const lightboxProject = lightboxIndex >= 0 ? projects[lightboxIndex] : null;

  const go = (dir: number) => {
    if (lightboxIndex < 0) return;
    const next = projects[(lightboxIndex + dir + projects.length) % projects.length];
    setLightboxId(next.id);
  };

  return (
    <section id="projects" className="pb-[30px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Примеры наших работ</h2>

        <div className="grid grid-cols-2 gap-[12px] md:grid-cols-3 md:gap-[15px]">
          {visible.map((p) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-[13px] bg-white shadow-soft"
            >
              <button
                type="button"
                onClick={() => setLightboxId(p.id)}
                className="group relative block h-[120px] w-full overflow-hidden md:h-[240px]"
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
                <div className="min-w-0">
                  <strong className="block text-[12px] leading-[1.25] text-ink">
                    {p.title}
                  </strong>
                  <span className="mt-0.5 hidden text-[11px] leading-[1.2] text-muted sm:block">
                    {p.area} · {p.district}
                  </span>
                </div>
                <span className="text-[16px] text-ink md:text-[20px]" aria-hidden="true">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>

        {projects.length > INITIAL_COUNT && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className={showAll ? 'btn btn-light' : 'btn btn-primary'}
            >
              {showAll ? 'Скрыть' : `Показать ещё ${projects.length - INITIAL_COUNT} работ`}
            </button>
          </div>
        )}
      </div>

      {lightboxProject && (
        <div
          className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxId(null)}
        >
          <button
            type="button"
            aria-label="Закрыть"
            onClick={() => setLightboxId(null)}
            className="absolute right-4 top-4 text-3xl leading-none text-white"
          >
            ✕
          </button>
          <button
            type="button"
            aria-label="Предыдущее"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-4xl leading-none text-white"
          >
            ‹
          </button>
          <div className="flex max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxProject.image}
              alt={lightboxProject.title}
              className="max-h-[72vh] max-w-full rounded-xl"
            />
            <div className="mt-3 w-full max-w-[560px] rounded-xl bg-white/10 p-4 text-white backdrop-blur">
              <div className="text-[16px] font-bold">{lightboxProject.title}</div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[13px] text-white/85 sm:grid-cols-4">
                <div><span className="text-white/60">Район:</span> {lightboxProject.district}</div>
                <div><span className="text-white/60">Площадь:</span> {lightboxProject.area}</div>
                <div><span className="text-white/60">Срок:</span> {lightboxProject.duration}</div>
                <div><span className="text-white/60">Бюджет:</span> {lightboxProject.budget}</div>
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Следующее"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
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
