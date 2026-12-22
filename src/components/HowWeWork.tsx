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

const guarantees = [
  { value: '5 лет', label: 'гарантия на все работы по договору' },
  { value: 'Смета', label: 'фиксированная стоимость без скрытых доплат' },
  { value: 'KNAUF · ABB · BIOFA', label: 'материалы закупаем и доставляем сами' },
];

export default function HowWeWork() {
  return (
    <section id="process" className="bg-white py-16 md:py-24">
      <div className="container-site">
        <h2 className="text-3xl md:text-4xl font-black mb-4">
          Как мы работаем
        </h2>
        <p className="text-lg text-body max-w-2xl mb-10">
          Прозрачный процесс от первой заявки до приёмки — вы всегда знаете, что
          происходит на объекте.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step.title}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                {index + 1}
              </div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-body leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 rounded-card bg-dark p-6 text-white sm:grid-cols-3 md:p-8">
          {guarantees.map((item) => (
            <div key={item.value}>
              <div className="text-lg md:text-xl font-black text-accent">
                {item.value}
              </div>
              <p className="mt-1 text-sm text-white/75">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
