const steps = [
  { title: 'Заявка', text: 'Обсуждаем задачу и отвечаем на вопросы.' },
  { title: 'Выезд', text: 'Осматриваем объект и выполняем замеры.' },
  { title: 'Расчёт', text: 'Подготавливаем смету по этапам.' },
  { title: 'Договор', text: 'Согласовываем условия и сроки.' },
  { title: 'Ремонт', text: 'Выполняем работы и контролируем качество.' },
  { title: 'Сдача', text: 'Передаём готовый объект заказчику.' },
];

export default function HowWeWork() {
  return (
    <section id="process" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
          От первого обращения до готового результата
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-card border border-line bg-white p-5"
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
