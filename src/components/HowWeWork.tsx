const steps = [
  {
    title: 'Заявка',
    text: 'Оставляете заявку на сайте или звоните — уточняем задачу и отвечаем на вопросы.',
  },
  {
    title: 'Замер',
    text: 'Бесплатно приезжаем на объект в удобное время и оцениваем объём работ.',
  },
  {
    title: 'Смета и договор',
    text: 'Готовим расчёт в течение 24 часов и фиксируем стоимость в договоре.',
  },
  {
    title: 'Ремонт',
    text: 'Работаем по этапам, закупаем и доставляем материалы, держим вас в курсе.',
  },
  {
    title: 'Приёмка',
    text: 'Проверяем результат вместе с вами, устраняем замечания и даём гарантию 5 лет.',
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
          Как мы работаем
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Прозрачный процесс от первой заявки до приёмки — вы всегда знаете, что
          происходит на объекте.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold text-ink">{step.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.text}
              </p>
              {index < steps.length - 1 && (
                <span
                  className="absolute -right-4 top-5 hidden text-xl text-primary lg:block"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
