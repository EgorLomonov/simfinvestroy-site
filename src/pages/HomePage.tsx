import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import Calculator from '../components/Calculator';
import ServicesLinks from '../components/ServicesLinks';
import WhyUs from '../components/WhyUs';
import HowWeWork from '../components/HowWeWork';
import Gallery from '../components/Gallery';
import LeadForm from '../components/LeadForm';
import Seo from '../components/Seo';
import { SITE_URL } from '../data/site';

export default function HomePage() {
  return (
    <>
      <Seo
        title="СимфИнвестСтрой — ремонт квартир под ключ в Симферополе"
        description="Комплексный ремонт квартир и коммерческих помещений под ключ. Бесплатный вызов замерщика, гарантия 5 лет, качественные материалы."
        canonical={`${SITE_URL}/`}
      />
      <Hero />
      <Advantages />
      <Calculator />
      <ServicesLinks />
      <WhyUs />
      <HowWeWork />
      <Gallery />
      <LeadForm />
    </>
  );
}
