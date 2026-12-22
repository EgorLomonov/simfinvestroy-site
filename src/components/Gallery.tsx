import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { galleryItems } from '../data/gallery';

const slides = galleryItems.map((item) => ({
  src: item.full,
  title: item.title,
  description: item.location,
}));

export default function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <section id="gallery" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
          Примеры наших работ
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Реальные объекты — косметический, капитальный и индивидуальный ремонт.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((g, i) => (
            <button
              key={g.id}
              onClick={() => setIndex(i)}
              className="group overflow-hidden rounded-card border border-line bg-surface text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative overflow-hidden">
                <img
                  src={g.src}
                  alt={g.title}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-surface/90 px-2 py-1 text-xs font-semibold text-ink">
                  Пример работ
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <div className="font-bold text-ink">{g.title}</div>
                  <div className="text-sm text-muted">{g.location}</div>
                </div>
                <span className="text-primary transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
      />
    </section>
  );
}
