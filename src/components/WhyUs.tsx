import type { ReactNode } from 'react';

const iconClass = 'h-full w-full';

function ShieldIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true">
      <path d="M16 3 28 8v8c0 7-5 11-12 14C9 27 4 23 4 16V8z" />
      <path d="m10 16 4 4 8-9" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true">
      <rect x="4" y="6" width="24" height="23" rx="2" />
      <path d="M10 3v6m12-6v6M4 13h24M10 18h4m4 0h4m-12 5h4" />
    </svg>
  );
}
function LayersIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true">
      <ellipse cx="16" cy="8" rx="10" ry="4" />
      <path d="M6 8v6c0 5 20 5 20 0V8M6 14v6c0 5 20 5 20 0v-6M6 20v5c0 5 20 5 20 0v-5" />
    </svg>
  );
}
function PathIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClass} aria-hidden="true">
      <path d="m4 16 7-7 6 4 4-3 7 6-8 9-6-4-4 2z" />
      <path d="m11 9 5-4 5 3m-10 8 5 5" />
    </svg>
  );
}

const items: { title: string; icon: ReactNode }[] = [
  { title: 'Качество и надёжность', icon: <ShieldIcon /> },
  { title: 'Соблюдение сроков', icon: <CalendarIcon /> },
  { title: 'Честная стоимость', icon: <LayersIcon /> },
  { title: 'Комплексный подход', icon: <PathIcon /> },
];

export default function WhyUs() {
  return (
    <section id="advantages" className="pb-[27px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Почему выбирают нас</h2>

        <div className="grid grid-cols-2 gap-y-2.5 md:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`flex items-center gap-[13px] px-2 py-1.5 md:justify-center md:border-r md:border-line md:px-[14px] ${
                i === items.length - 1 ? 'md:border-0' : ''
              }`}
            >
              <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-[12px] bg-[#f0eee7] p-2 text-primary md:h-[52px] md:w-[52px] md:rounded-[14px]">
                {item.icon}
              </span>
              <strong className="text-[12px] leading-[1.2] text-ink md:text-[14px]">
                {item.title}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
