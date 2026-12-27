import { Link } from 'react-router-dom';

const services = [
  { to: '/remont-kvartir', label: 'Ремонт квартир' },
  { to: '/remont-domov', label: 'Ремонт домов' },
  { to: '/remont-ofisov', label: 'Коммерческие помещения' },
];

export default function ServicesNav() {
  return (
    <div className="rounded-[15px] border border-line bg-white p-[20px] md:p-[24px]">
      <h2 className="mb-[12px] text-[18px] md:text-[20px]">Наши услуги</h2>
      <ul className="grid gap-2 sm:grid-cols-3">
        {services.map((s) => (
          <li key={s.to}>
            <Link
              to={s.to}
              className="flex items-center justify-between gap-2 rounded-[10px] bg-cream px-4 py-3 text-[14px] font-bold text-ink transition hover:bg-white hover:text-primary"
            >
              {s.label}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
