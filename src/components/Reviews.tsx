const reviews = [
  {
    name: 'Анна',
    place: 'ул. Киевская',
    text: 'Делали ремонт двухкомнатной квартиры под ключ. Смету не превысили, сдали точно в срок. Очень довольны результатом.',
  },
  {
    name: 'Дмитрий',
    place: 'ЖК «Крымский»',
    text: 'Капитальный ремонт в новостройке. Материалы закупили сами, всё согласовали заранее. Работают аккуратно и по договору.',
  },
  {
    name: 'Елена',
    place: 'пр. Победы',
    text: 'Ремонт ванной и кухни. Сделали гидроизоляцию по уму, без сюрпризов по деньгам. Рекомендую знакомым.',
  },
];

export default function Reviews() {
  return (
    <section className="pb-[30px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Отзывы клиентов</h2>
        <div className="grid gap-[12px] md:grid-cols-3 md:gap-[15px]">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-[13px] bg-white p-5 shadow-soft">
              <p className="text-[14px] leading-[1.6] text-body">«{r.text}»</p>
              <div className="mt-3 flex items-baseline gap-2 border-t border-line pt-3">
                <strong className="text-[14px] text-ink">{r.name}</strong>
                <span className="text-[12px] text-muted">{r.place}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
