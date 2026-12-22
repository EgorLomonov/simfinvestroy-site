const metrics = [
  { value: '5 лет', label: 'гарантия на работы' },
  { value: '24 ч', label: 'смета после замера' },
  { value: '0 ₽', label: 'выезд замерщика' },
  { value: 'KNAUF · ABB · BIOFA', label: 'материалы' },
];

export default function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="container-site grid items-center gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-card shadow-card">
          <img
            src="/images/gallery-2-1200x800-original.webp"
            alt="Готовый ремонт квартиры"
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </div>

        <div>
          <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
            О компании
          </h2>
          <p className="leading-relaxed text-body">
            «СимфИнвестСтрой» выполняет ремонт квартир и коммерческих помещений
            под ключ в Симферополе и Симферопольском районе. Берём на себя весь
            цикл — замер, смета, закупка материалов, работы и приёмка.
          </p>
          <p className="mt-4 leading-relaxed text-body">
            Работаем по договору, с прорабом на объекте и фиксированной сметой.
            Материалы — KNAUF, ABB, BIOFA. Гарантия на все работы — 5 лет.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.value}
                className="rounded-card border border-line bg-surface p-4 text-center"
              >
                <div className="text-lg font-extrabold text-primary">
                  {m.value}
                </div>
                <div className="mt-1 text-xs text-muted">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
