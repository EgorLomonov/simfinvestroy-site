import { useState } from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import ServicesLinks from '../components/ServicesLinks';
import WhyUs from '../components/WhyUs';
import HowWeWork from '../components/HowWeWork';
import Gallery from '../components/Gallery';
import Calculator from '../components/Calculator';
import LeadForm from '../components/LeadForm';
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
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Seo
        title="Ремонт квартир, домов и коммерческих помещений в Симферополе — СимфИнвестСтрой"
        description="Ремонт квартир под ключ, ремонт частных домов и коммерческих помещений в Симферополе и Крыму. Рассчитайте предварительную стоимость ремонта и оставьте заявку."
        canonical={`${SITE_URL}/`}
      />
      <Hero />
      <TrustBar />
      <ServicesLinks />
      <WhyUs />
      <HowWeWork />
      <Gallery />
      <Calculator onGetEstimate={handleEstimate} />
      <LeadForm prefill={prefill} />
    </>
  );
}
