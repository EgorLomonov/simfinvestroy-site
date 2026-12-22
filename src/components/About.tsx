export default function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="container-site grid items-center gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-card shadow-card">
          <img
            src="/images/gallery-2-1200x800-original.webp"
            alt="Готовый ремонт квартиры"
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </div>

        <div>
          <h2 className="mb-4 text-3xl font-extrabold leading-[1.15] md:text-4xl">
            Надёжный партнёр в сфере ремонта
          </h2>
          <p className="leading-relaxed text-body">
            «СимфИнвестСтрой» — ремонтная компания, специализирующаяся на
            комплексном ремонте квартир, частных домов и коммерческих помещений
            в Симферополе и Республике Крым.
          </p>
          <p className="mt-4 leading-relaxed text-body">
            Мы уделяем внимание качеству исполнения, организации работ,
            соблюдению согласованной сметы и контролю каждого этапа ремонта.
          </p>
        </div>
      </div>
    </section>
  );
}
