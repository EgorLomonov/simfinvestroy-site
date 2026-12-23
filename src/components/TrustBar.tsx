import type { ReactNode } from 'react';

const iconClass = 'h-full w-full';

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" className={iconClass} aria-hidden="true">
      <path d="M20 3 34 8v10c0 9-6 15-14 19C12 33 6 27 6 18V8z" />
      <path d="m13 20 5 5 10-11" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" className={iconClass} aria-hidden="true">
      <circle cx="20" cy="14" r="9" />
      <path d="m14 22-2 14 8-4 8 4-2-14M16 14l3 3 6-7" />
    </svg>
  );
}
function DocIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" className={iconClass} aria-hidden="true">
      <rect x="6" y="4" width="28" height="32" rx="3" />
      <path d="M12 11h16M12 17h4m4 0h4m-12 6h4m4 0h4m-12 6h4m4 0h4" />
    </svg>
  );
}
function TeamIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" className={iconClass} aria-hidden="true">
      <circle cx="14" cy="13" r="5" />
      <circle cx="27" cy="13" r="5" />
      <path d="M4 33v-4c0-5 4-8 10-8s10 3 10 8v4M23 22c7-2 13 2 13 7v4" />
    </svg>
  );
}

const items: { title: string; icon: ReactNode }[] = [
  { title: 'Работа по договору', icon: <ShieldCheckIcon /> },
  { title: 'Гарантия на работы', icon: <ShieldIcon /> },
  { title: 'Прозрачная смета', icon: <DocIcon /> },
  { title: 'Опытная команда', icon: <TeamIcon /> },
];

export default function TrustBar() {
  return (
    <section className="border-b border-[#eae6de] bg-[#f5f2ec]">
      <div className="container-site grid grid-cols-2 items-center py-2.5 md:h-[70px] md:grid-cols-4 md:py-0">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-center gap-2.5 px-2 py-2.5 md:justify-center md:border-r md:border-[#d5d0c6] md:px-3 md:py-0 ${
              i === items.length - 1 ? 'md:border-0' : ''
            }`}
          >
            <span className="h-7 w-7 flex-none text-primary md:h-[34px] md:w-[34px]">
              {item.icon}
            </span>
            <strong className="text-[11px] font-bold leading-[1.15] text-ink md:text-[14px]">
              {item.title}
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}
