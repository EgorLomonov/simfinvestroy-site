import { contacts } from '../data/contacts';

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="pt-36 pb-16 md:pt-44 md:pb-24">
      <div className="container-site grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">
            Симферополь и Симферопольский район
          </p>
          <h1 className="mb-6 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
            Ремонт квартир <span className="text-primary">под ключ</span> в
            Симферополе
          </h1>
          <p className="mb-8 max-w-xl text-lg text-body">
            Комплексный ремонт квартир и коммерческих помещений. Бесплатный
            замер, фиксированная смета, гарантия 5 лет.
          </p>

          <div className="flex flex-wrap gap-3">
            <button onClick={onOpenModal} className="btn btn-primary">
              Оставить заявку
            </button>
            <a
              href={`tel:${contacts.phone1Href}`}
              className="btn btn-secondary-outline"
            >
              Позвонить
            </a>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
            <div>
              <div className="text-2xl font-black text-dark">5 лет</div>
              <div className="text-sm text-body">гарантия</div>
            </div>
            <div>
              <div className="text-2xl font-black text-dark">24 ч</div>
              <div className="text-sm text-body">смета</div>
            </div>
            <div>
              <div className="text-2xl font-black text-dark">0 ₽</div>
              <div className="text-sm text-body">замер</div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-card shadow-cardLg">
          <img
            src="/images/index-1-slider-1-1920x768.webp"
            alt="Ремонт квартир под ключ в Симферополе"
            width={1920}
            height={768}
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
