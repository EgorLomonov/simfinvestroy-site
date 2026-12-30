import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import ServicesLinks from '../components/ServicesLinks';
import WhyUs from '../components/WhyUs';
import HowWeWork from '../components/HowWeWork';
import Gallery from '../components/Gallery';
import LeadForm from '../components/LeadForm';
import Reveal from '../components/Reveal';
import Stats from '../components/Stats';
import Reviews from '../components/Reviews';
import Seo from '../components/Seo';
import { SITE_URL } from '../data/site';

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'СимфИнвестСтрой',
  url: `${SITE_URL}/`,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export default function HomePage() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>
      <Seo
        title="Ремонт квартир, домов и коммерческих помещений в Симферополе — СимфИнвестСтрой"
        description="Ремонт квартир под ключ, ремонт частных домов и коммерческих помещений в Симферополе и Крыму. Рассчитайте предварительную стоимость ремонта и оставьте заявку."
        canonical={`${SITE_URL}/`}
      />
      <Hero />
      <TrustBar />
      <Stats />
      <Reveal><ServicesLinks /></Reveal>
      <Reveal><WhyUs /></Reveal>
      <Reveal><HowWeWork /></Reveal>
      <Reveal><Gallery /></Reveal>
      <Reveal><Reviews /></Reveal>
      <Reveal><LeadForm /></Reveal>
    </>
  );
}
