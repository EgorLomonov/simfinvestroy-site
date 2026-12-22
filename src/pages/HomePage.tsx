import { useState } from 'react';
import Hero from '../components/Hero';
import ServicesLinks from '../components/ServicesLinks';
import About from '../components/About';
import Gallery from '../components/Gallery';
import WhyUs from '../components/WhyUs';
import HowWeWork from '../components/HowWeWork';
import Calculator from '../components/Calculator';
import LeadForm from '../components/LeadForm';
import Contacts from '../components/Contacts';
import Seo from '../components/Seo';
import { SITE_URL } from '../data/site';

interface EstimatePrefill {
  objectType: string;
  area: number;
  typeLabel: string;
  pricePerM: number;
  materials: boolean;
  wishes: string;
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
        title="Ремонт квартир, домов и коммерческих помещений в Симферополе — СимфИнвестСтрой"
        description="Ремонт квартир под ключ, ремонт частных домов и коммерческих помещений в Симферополе и Крыму. Рассчитайте предварительную стоимость ремонта и оставьте заявку."
        canonical={`${SITE_URL}/`}
      />
      <Hero />
      <ServicesLinks />
      <About />
      <Gallery />
      <WhyUs />
      <HowWeWork />
      <Calculator onGetEstimate={handleEstimate} />
      <LeadForm prefill={prefill} />
      <Contacts />
    </>
  );
}
