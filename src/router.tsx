import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy } from 'react';
import RootLayout from './layouts/RootLayout';
import NotFoundPage from './pages/NotFoundPage';

const HomePage = lazy(() => import('./pages/HomePage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactsPage = lazy(() => import('./pages/ContactsPage'));
const PricePage = lazy(() => import('./pages/PricePage'));
const ServicesIndex = lazy(() => import('./pages/ServicesIndex'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      {
        path: 'remont-kvartir',
        element: <ServicePage slug="remont-kvartir" />,
      },
      {
        path: 'kosmeticheskiy-remont',
        element: <ServicePage slug="kosmeticheskiy-remont" />,
      },
      {
        path: 'kapitalnyy-remont',
        element: <ServicePage slug="kapitalnyy-remont" />,
      },
      { path: 'remont-ofisov', element: <ServicePage slug="remont-ofisov" /> },
      { path: 'remont-domov', element: <ServicePage slug="remont-domov" /> },
      { path: 'elektromontazh', element: <ServicePage slug="elektromontazh" /> },
      { path: 'santehnika', element: <ServicePage slug="santehnika" /> },
      { path: 'dizajn-proekt', element: <ServicePage slug="dizajn-proekt" /> },
      { path: 'pereplanirovka', element: <ServicePage slug="pereplanirovka" /> },
      { path: 'remont-odnokomnatnoj-kvartiry', element: <LandingPage slug="remont-odnokomnatnoj-kvartiry" /> },
      { path: 'remont-dvuhkomnatnoj-kvartiry', element: <LandingPage slug="remont-dvuhkomnatnoj-kvartiry" /> },
      { path: 'remont-trehkomnatnoj-kvartiry', element: <LandingPage slug="remont-trehkomnatnoj-kvartiry" /> },
      { path: 'remont-v-novostrojke', element: <LandingPage slug="remont-v-novostrojke" /> },
      { path: 'remont-vtorichki', element: <LandingPage slug="remont-vtorichki" /> },
      { path: 'remont-v-hrushhevke', element: <LandingPage slug="remont-v-hrushhevke" /> },
      { path: 'remont-vannoj', element: <LandingPage slug="remont-vannoj" /> },
      { path: 'remont-kuhni', element: <LandingPage slug="remont-kuhni" /> },
      { path: 'remont-sanuzla', element: <LandingPage slug="remont-sanuzla" /> },
      { path: 'remont-balkona', element: <LandingPage slug="remont-balkona" /> },
      { path: 'remont-spalni', element: <LandingPage slug="remont-spalni" /> },
      { path: 'remont-gostinoj', element: <LandingPage slug="remont-gostinoj" /> },
      { path: 'remont-prihozhej', element: <LandingPage slug="remont-prihozhej" /> },
      { path: 'remont-pod-klyuch-cena', element: <LandingPage slug="remont-pod-klyuch-cena" /> },
      { path: 'remont-kvartir-kievskij-rajon', element: <LandingPage slug="remont-kvartir-kievskij-rajon" /> },
      { path: 'remont-kvartir-zheleznodorozhnyj-rajon', element: <LandingPage slug="remont-kvartir-zheleznodorozhnyj-rajon" /> },
      { path: 'remont-kvartir-centralnyj-rajon', element: <LandingPage slug="remont-kvartir-centralnyj-rajon" /> },
      { path: 'remont-v-zhk-krymskij', element: <LandingPage slug="remont-v-zhk-krymskij" /> },
      { path: 'remont-v-zhk-predgore', element: <LandingPage slug="remont-v-zhk-predgore" /> },
      { path: 'remont-v-zhk-nebesa', element: <LandingPage slug="remont-v-zhk-nebesa" /> },
      { path: 'remont-v-zhk-solnechnyj', element: <LandingPage slug="remont-v-zhk-solnechnyj" /> },
      { path: 'blog/skolko-stoit-remont-kvartiry', element: <BlogPost slug="skolko-stoit-remont-kvartiry" /> },
      { path: 'blog/kosmeticheskij-ili-kapitalnyj-remont', element: <BlogPost slug="kosmeticheskij-ili-kapitalnyj-remont" /> },
      { path: 'blog/kak-vybrat-podryadchika', element: <BlogPost slug="kak-vybrat-podryadchika" /> },
      { path: 'blog/chto-vhodit-v-smetu', element: <BlogPost slug="chto-vhodit-v-smetu" /> },
      { path: 'blog/sroki-remonta-kvartiry', element: <BlogPost slug="sroki-remonta-kvartiry" /> },
      { path: 'blog/remont-v-novostrojke-pod-klyuch', element: <BlogPost slug="remont-v-novostrojke-pod-klyuch" /> },
      { path: 'blog/remont-vtorichki-s-chego-nachat', element: <BlogPost slug="remont-vtorichki-s-chego-nachat" /> },
      { path: 'blog/kak-podgotovit-kvartiru-k-remontu', element: <BlogPost slug="kak-podgotovit-kvartiru-k-remontu" /> },
      { path: 'blog/vybor-materialov-dlya-remonta', element: <BlogPost slug="vybor-materialov-dlya-remonta" /> },
      { path: 'blog/etapy-remonta-kvartiry-pod-klyuch', element: <BlogPost slug="etapy-remonta-kvartiry-pod-klyuch" /> },
      { path: 'o-kompanii', element: <AboutPage /> },
      { path: 'kontakty', element: <ContactsPage /> },
      { path: 'ceny', element: <PricePage /> },
      { path: 'uslugi', element: <ServicesIndex /> },
      { path: 'stati', element: <BlogIndex /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
