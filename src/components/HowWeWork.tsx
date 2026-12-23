import type { ReactNode } from 'react';

const iconClass = 'h-full w-full';

const steps: { title: string; icon: ReactNode }[] = [
  {
    title: 'Заявка или звонок',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true">
        <rect x="6" y="5" width="18" height="23" rx="2" />
        <path d="M11 3h8v5h-8zm-1 12h10m-10 5h10" />
      </svg>
    ),
  },
  {
    title: 'Замер и консультация',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true">
        <path d="M4 24h24M7 24V9h12v15M19 14h7v10M10 13h6m-6 5h6" />
      </svg>
    ),
  },
  {
    title: 'Смета и договор',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true">
        <rect x="5" y="4" width="22" height="24" rx="2" />
        <path d="M10 10h12M10 15h4m4 0h4m-12 5h4m4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Выполнение работ',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true">
        <path d="M4 16 16 5l12 11M7 14v14h18V14M11 11l5-4 5 4" />
      </svg>
    ),
  },
  {
    title: 'Сдача готового объекта',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClass} aria-hidden="true">
        <path d="m4 16 12-11 12 11M7 14v14h18V14M13 28v-9h6v9" />
        <path d="m12 13 3 3 6-7" />
      </svg>
    ),
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="pb-[27px]">
      <div className="container-site">
        <h2 className="mb-[13px] md:mb-[15px]">Как мы работаем</h2>

        <div className="grid grid-cols-2 gap-x-[12px] gap-y-[17px] md:grid-cols-5 md:gap-[18px]">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`relative ${i === steps.length - 1 ? 'col-span-2 md:col-span-1 md:w-full' : ''}`}
            >
              <div className="relative flex h-[91px] flex-col items-center justify-center rounded-[14px] bg-[#f4f1eb] px-2 pb-2 pt-[13px] text-center md:h-[94px]">
                <span className="absolute -top-[11px] left-1/2 flex h-[26px] w-[26px] -translate-x-1/2 items-center justify-center rounded-full bg-[#858b5c] text-[14px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span className="mb-[5px] h-[28px] w-[28px] text-[#686e4a]">
                  {step.icon}
                </span>
                <strong className="text-[12px] leading-[1.15] text-ink md:text-[13px]">
                  {step.title}
                </strong>
              </div>
              {i < steps.length - 1 && (
                <span
                  className="absolute -right-4 top-[37px] hidden text-[23px] text-ink md:block"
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
