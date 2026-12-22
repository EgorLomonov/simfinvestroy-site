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
  return (
    <section id="gallery" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
          Результат говорит сам за себя
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-card border border-line bg-white shadow-soft"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="h-52 w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-ink">
                  DEMO
                </span>
              </div>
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
    </section>
  );
}
