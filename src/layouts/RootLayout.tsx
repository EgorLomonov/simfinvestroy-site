import { Suspense, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RequestModal from '../components/RequestModal';
import Preloader from '../components/Preloader';
import MobileCallBar from '../components/MobileCallBar';
import { metrikaHit, reachGoal } from '../lib/metrica';

export default function RootLayout() {
  const [modalOpen, setModalOpen] = useState(false);
  const location = useLocation();
  const firstHit = useRef(true);

  useEffect(() => {
    if (firstHit.current) {
      firstHit.current = false;
      return;
    }
    metrikaHit(window.location.href);
  }, [location.pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a');
      if (link?.getAttribute('href')?.startsWith('tel:')) {
        reachGoal('phone');
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const openModal = () => {
    reachGoal('modal');
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Preloader />
      <Header onOpenModal={openModal} />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              Загрузка…
            </div>
          }
        >
          <Outlet context={{ openModal }} />
        </Suspense>
      </main>
      <Footer />
      <MobileCallBar onOpenModal={openModal} />
      <RequestModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
