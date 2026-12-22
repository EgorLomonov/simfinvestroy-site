export default function Hero() {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="container-site grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Симферополь и район
          </p>
          <h1 className="mb-5 text-4xl font-extrabold leading-[1.1] md:text-5xl">
            Ремонт квартир <span className="text-primary">под ключ</span> в
            Симферополе
          </h1>
          <p className="mb-8 max-w-xl text-base text-body md:text-lg">
            Берём на себя весь процесс — от замера и сметы до чистовой отделки и
            приёмки. Фиксируем стоимость в договоре, гарантия 5 лет.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#calculator" className="btn btn-primary">
              Рассчитать стоимость →
            </a>
            <a href="#gallery" className="btn btn-secondary-outline">
              Смотреть примеры работ
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-card shadow-cardLg">
          <img
            src="/images/index-1-slider-1-1920x768.webp"
            alt="Ремонт квартир под ключ в Симферополе"
            width={1920}
            height={768}
            fetchPriority="high"
            className="h-auto w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface/60 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
