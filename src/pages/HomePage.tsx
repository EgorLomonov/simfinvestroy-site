import { useState } from 'react';
import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import ServicesLinks from '../components/ServicesLinks';
import About from '../components/About';
import Gallery from '../components/Gallery';
import WhyUs from '../components/WhyUs';
import HowWeWork from '../components/HowWeWork';
import Calculator from '../components/Calculator';
import LeadForm from '../components/LeadForm';
import Seo from '../components/Seo';
import { SITE_URL } from '../data/site';

interface EstimatePrefill {
  area: number;
  typeLabel: string;
  pricePerM: number;
  materials: boolean;
}

export default function HomePage() {
  const [prefill, setPrefill] = useState<EstimatePrefill | null>(null);

  const handleEstimate = (params: EstimatePrefill) => {
    setPrefill(params);
    document.getElementById('lead')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Seo
        title="СимфИнвестСтрой — ремонт квартир под ключ в Симферополе"
        description="Комплексный ремонт квартир и коммерческих помещений под ключ. Бесплатный вызов замерщика, гарантия 5 лет, качественные материалы."
        canonical={`${SITE_URL}/`}
      />
      <Hero />
      <Advantages />
      <ServicesLinks />
      <About />
      <Gallery />
      <WhyUs />
      <HowWeWork />
      <Calculator onGetEstimate={handleEstimate} />
      <LeadForm prefill={prefill} />
    </>
  );
}
