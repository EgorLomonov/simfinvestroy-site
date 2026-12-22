import { contacts } from '../data/contacts';

interface MobileCallBarProps {
  onOpenModal: () => void;
}

export default function MobileCallBar({ onOpenModal }: MobileCallBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[1500] border-t border-line bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={`tel:${contacts.phone1Href}`} className="btn btn-secondary">
          Позвонить
        </a>
        <button onClick={onOpenModal} className="btn btn-primary">
          Оставить заявку
        </button>
      </div>
    </div>
  );
}
