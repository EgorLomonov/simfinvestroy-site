import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy } from 'react';
import RootLayout from './layouts/RootLayout';
import NotFoundPage from './pages/NotFoundPage';

const HomePage = lazy(() => import('./pages/HomePage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));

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
      { path: 'remont-odnokomnatnoj-kvartiry', element: <LandingPage slug="remont-odnokomnatnoj-kvartiry" /> },
      { path: 'remont-dvuhkomnatnoj-kvartiry', element: <LandingPage slug="remont-dvuhkomnatnoj-kvartiry" /> },
      { path: 'remont-trehkomnatnoj-kvartiry', element: <LandingPage slug="remont-trehkomnatnoj-kvartiry" /> },
      { path: 'remont-v-novostrojke', element: <LandingPage slug="remont-v-novostrojke" /> },
      { path: 'remont-vtorichki', element: <LandingPage slug="remont-vtorichki" /> },
      { path: 'remont-v-hrushhevke', element: <LandingPage slug="remont-v-hrushhevke" /> },
      { path: 'remont-vannoj', element: <LandingPage slug="remont-vannoj" /> },
      { path: 'remont-kuhni', element: <LandingPage slug="remont-kuhni" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
