const advantages = [
  { title: 'Договор', text: 'Работаем официально' },
  { title: 'Прозрачная смета', text: 'Без скрытых доплат' },
  { title: 'Контроль качества', text: 'Прораб на объекте' },
  { title: 'Гарантия', text: 'На выполненные работы' },
];

export default function Hero() {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="container-site grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Квартиры · Частные дома · Коммерческие помещения
          </p>
          <h1 className="mb-5 text-[32px] font-bold leading-[1.15] md:text-5xl">
            Ремонт квартир, частных домов и коммерческих помещений в Симферополе
            и Крыму
          </h1>
          <p className="mb-8 max-w-xl text-base text-body md:text-lg">
            Комплексный ремонт и отделка под ключ. От первого замера и расчёта
            сметы до готового интерьера.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#calculator" className="btn btn-primary">
              Рассчитать стоимость ремонта
            </a>
            <a href="#gallery" className="btn btn-secondary-outline">
              Посмотреть наши работы
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {advantages.map((a) => (
              <div
                key={a.title}
                className="rounded-card border border-line bg-white p-3"
              >
                <div className="text-sm font-bold text-ink">{a.title}</div>
                <div className="mt-0.5 text-xs text-muted">{a.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-card shadow-cardLg">
          <img
            src="/images/index-1-slider-1-1920x768.webp"
            alt="Современный светлый интерьер после ремонта"
            width={1920}
            height={768}
            fetchPriority="high"
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
