interface ParallaxCTAProps {
  onOpenModal: () => void;
}

export default function ParallaxCTA({ onOpenModal }: ParallaxCTAProps) {
  return (
    <section className="py-16">
      <div className="container-site">
        <div className="rounded-card bg-dark p-8 text-center text-white md:p-12">
          <h2 className="mb-4 text-3xl font-black text-white md:text-4xl">
            Оставьте <span className="font-light text-white/80">заявку</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-white/80">
            С вами свяжется наш замерщик и приедет в удобное время. Мы составим
            расчёт в течение 24 часов и свяжемся с вами.
          </p>
          <button onClick={onOpenModal} className="btn btn-primary">
            Оставить заявку
          </button>
        </div>
      </div>
    </section>
  );
}
