import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy } from 'react';
import RootLayout from './layouts/RootLayout';
import NotFoundPage from './pages/NotFoundPage';

const HomePage = lazy(() => import('./pages/HomePage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));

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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
