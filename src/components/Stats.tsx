const items = [
  { value: '12+', label: 'лет на рынке' },
  { value: '200+', label: 'объектов сдано' },
  { value: '5 лет', label: 'гарантия на работы' },
  { value: '100%', label: 'смета фиксируется в договоре' },
];

export default function Stats() {
  return (
    <section className="pb-[30px]">
      <div className="container-site">
        <div className="grid grid-cols-2 gap-[12px] md:grid-cols-4 md:gap-[15px]">
          {items.map((item) => (
            <div key={item.label} className="rounded-[13px] bg-cream p-5 text-center md:p-6">
              <div className="text-[26px] font-extrabold leading-none text-primary md:text-[32px]">
                {item.value}
              </div>
              <div className="mt-2 text-[12px] text-muted md:text-[13px]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
