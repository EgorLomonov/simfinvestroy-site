import type { ReactNode } from 'react';

const iconClass = 'h-6 w-6';

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  );
}

const items: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: 'Прораб на объекте',
    text: 'Контроль качества на каждом этапе работ.',
    icon: <UserIcon />,
  },
  {
    title: 'Честная смета',
    text: 'Фиксируем стоимость в договоре, без скрытых доплат.',
    icon: <DocIcon />,
  },
  {
    title: 'Материалы сами',
    text: 'Закупаем и доставляем KNAUF, ABB, BIOFA.',
    icon: <BoxIcon />,
  },
  {
    title: 'Гарантия 5 лет',
    text: 'На все ремонтные работы по договору.',
    icon: <ShieldIcon />,
  },
];

export default function WhyUs() {
  return (
    <section id="whyus" className="py-14 md:py-20">
      <div className="container-site">
        <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
          Почему выбирают нас
        </h2>
        <p className="mb-10 max-w-2xl text-base text-body md:text-lg">
          Работаем прозрачно и отвечаем за результат — от первой консультации до
          гарантийного срока.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-card border border-line bg-surface p-5"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[12px] bg-primary/10 text-primary">
                {item.icon}
              </span>
              <div>
                <div className="font-bold text-ink">{item.title}</div>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
