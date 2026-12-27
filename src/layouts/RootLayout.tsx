import { Suspense, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadWizard from '../components/LeadWizard';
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
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts < 25) {
        attempts += 1;
        setTimeout(tryScroll, 120);
      }
    };
    const timer = setTimeout(tryScroll, 120);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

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
    <div className="min-h-screen-safe flex flex-col">
      <Preloader />
      <Header onOpenModal={openModal} />
      <main className="flex-1" id="top">
        <Suspense
          fallback={
            <div className="min-h-screen-safe flex items-center justify-center">
              Загрузка…
            </div>
          }
        >
          <Outlet context={{ openModal }} />
        </Suspense>
      </main>
      <Footer onOpenModal={openModal} />
      <MobileCallBar onOpenModal={openModal} />
      <LeadWizard open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
