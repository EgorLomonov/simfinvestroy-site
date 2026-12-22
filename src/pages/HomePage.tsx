import { useOutletContext } from 'react-router-dom';
import Hero from '../components/Hero';
import ServicesLinks from '../components/ServicesLinks';
import Pricing from '../components/Pricing';
import About from '../components/About';
import HowWeWork from '../components/HowWeWork';
import Gallery from '../components/Gallery';
import Mission from '../components/Mission';
import ParallaxCTA from '../components/ParallaxCTA';
import Faq from '../components/Faq';
import Seo from '../components/Seo';
import { SITE_URL } from '../data/site';

interface RootContext {
  openModal: () => void;
}

export default function HomePage() {
  const { openModal } = useOutletContext<RootContext>();

  return (
    <>
      <Seo
        title="СимфИнвестСтрой — ремонт квартир под ключ в Симферополе"
        description="Комплексный ремонт квартир и коммерческих помещений под ключ. Бесплатный вызов замерщика, гарантия 5 лет, качественные материалы."
        canonical={`${SITE_URL}/`}
      />
      <Hero onOpenModal={openModal} />
      <ServicesLinks />
      <Pricing />
      <About />
      <HowWeWork />
      <Gallery />
      <Mission />
      <ParallaxCTA onOpenModal={openModal} />
      <Faq />
    </>
  );
}
