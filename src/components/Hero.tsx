import { useOutletContext } from 'react-router-dom';

export default function Hero() {
  const { openModal } = useOutletContext<{ openModal: () => void }>();
  return (
    <section className="relative overflow-hidden bg-[#eeeae2]">
      <div className="absolute inset-0 md:left-[39%]">
        <img
          src="/images/index-1-slider-1-1920x768.webp"
          alt="Современный светлый интерьер после ремонта"
          className="h-full w-full object-cover object-[center_55%]"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#f7f4ed] via-[#f7f4ed]/82 to-transparent" />

      <div className="container-site relative flex min-h-[390px] items-center md:min-h-[346px]">
        <div className="w-full py-8 md:-ml-6 md:w-[49%]">
          <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-ink md:text-[12px]">
            <span className="h-px w-[25px] bg-ink" aria-hidden="true" />
            Ремонт под ключ
          </div>
          <h1 className="mb-4 max-w-[440px] md:mb-[17px] md:max-w-[570px]">
            Ремонт квартир, частных домов и коммерческих помещений в
            Симферополе и Крыму
          </h1>
          <p className="mb-[18px] max-w-[340px] text-[14px] md:mb-[19px] md:max-w-[450px] md:text-[16px]">
            От замера и сметы до готового пространства. Качественно, в срок, с
            гарантией.
          </p>

          <div className="flex flex-wrap gap-2 md:gap-[14px]">
            <button type="button" onClick={openModal} className="btn btn-primary h-[45px] px-[13px] text-[11px] md:h-[47px] md:px-[25px] md:text-[14px]">
              Рассчитать стоимость →
            </button>
            <a href="#projects" className="btn btn-light h-[45px] px-[13px] text-[11px] md:h-[47px] md:px-[25px] md:text-[14px]">
              Смотреть примеры работ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
