const steps = [
  {
    title: 'Заявка',
    text: 'Оставляете заявку на сайте или звоните — уточняем задачу.',
  },
  {
    title: 'Замер',
    text: 'Бесплатно приезжаем на объект и оцениваем объём работ.',
  },
  {
    title: 'Смета',
    text: 'Готовим подробный расчёт с разбивкой по этапам.',
  },
  {
    title: 'Договор',
    text: 'Фиксируем стоимость, сроки и гарантию в договоре.',
  },
  {
    title: 'Ремонт',
    text: 'Работаем по этапам, закупаем материалы и держим вас в курсе.',
  },
  {
    title: 'Сдача объекта',
    text: 'Принимаем результат вместе с вами и даём гарантию 5 лет.',
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
          Этапы работы
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Прозрачный процесс от первой заявки до сдачи объекта.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-card border border-line bg-surface p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold text-ink">{step.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
