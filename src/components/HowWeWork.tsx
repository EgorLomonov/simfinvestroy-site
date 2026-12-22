const steps = [
  { title: 'Заявка', text: 'Обсуждаем задачи и пожелания заказчика.' },
  { title: 'Знакомство с объектом', text: 'Выезд специалиста и осмотр помещения.' },
  { title: 'Расчёт стоимости', text: 'Подготовка сметы и согласование объёма работ.' },
  { title: 'Договор', text: 'Фиксация условий и согласование сроков.' },
  { title: 'Выполнение ремонта', text: 'Организация работ и контроль качества.' },
  { title: 'Сдача объекта', text: 'Приёмка результата заказчиком.' },
];

export default function HowWeWork() {
  return (
    <section id="process" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
          Как мы работаем
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-card border border-line bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold tracking-wider text-coffee">
                  {String(index + 1).padStart(2, '0')}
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
