import { contacts } from '../data/contacts';

export default function MobileCallBar({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[1500] grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={`tel:${contacts.phone1Href}`}
        className="btn btn-light h-[43px] px-2.5 text-[12px]"
      >
        Позвонить
      </a>
      <button type="button" onClick={onOpenModal} className="btn btn-primary h-[43px] px-2.5 text-[12px]">
        Оставить заявку
      </button>
    </div>
  );
}
