import { Link, useOutletContext } from 'react-router-dom';
import Seo from '../components/Seo';
import { calcRates, materialsRatio } from '../data/calcConfig';
import { SITE_URL } from '../data/site';

export default function PricePage() {
  const { openModal } = useOutletContext<{ openModal: () => void }>();

  return (
    <>
      <Seo
        title="Цены на ремонт в Симферополе — СимфИнвестСтрой"
        description="Цены на ремонт квартир в Симферополе: стоимость за м² по видам ремонта. Бесплатный замер и точная смета по этапам."
        canonical={`${SITE_URL}/ceny`}
      />

      <section className="pb-[46px] pt-[104px] md:pt-[128px]">
        <div className="container-site max-w-[820px]">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Цены</span>
          </nav>

          <h1 className="mb-[16px] md:mb-[20px]">Цены на ремонт</h1>
          <p className="mb-[24px] max-w-[640px] text-[16px] leading-[1.7] text-body md:text-[17px]">
            Ориентировочная стоимость работ за квадратный метр. Точную смету составляем после бесплатного замера и фиксируем в договоре.
          </p>

          <div className="overflow-hidden rounded-[15px] border border-line">
            <table className="w-full text-left text-[14px] md:text-[15px]">
              <thead>
                <tr className="bg-cream text-ink">
                  <th className="px-4 py-3 font-bold">Вид ремонта</th>
                  <th className="px-4 py-3 font-bold">Стоимость работ</th>
                  <th className="hidden px-4 py-3 font-bold sm:table-cell">С материалами*</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {calcRates.map((rate) => (
                  <tr key={rate.id} className="bg-white">
                    <td className="px-4 py-3 text-ink">{rate.label}</td>
                    <td className="px-4 py-3 font-bold text-ink">{rate.price.toLocaleString('ru-RU')} ₽/м²</td>
                    <td className="hidden px-4 py-3 text-body sm:table-cell">
                      {Math.round(rate.price * (1 + materialsRatio)).toLocaleString('ru-RU')} ₽/м²
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-[12px] text-[12px] text-muted">
            *С материалами — ориентировочно, материалы считаются по фактическому объёму и согласовываются заранее.
          </p>

          <div className="mt-[28px] rounded-[15px] bg-cream p-[24px] text-center md:p-[32px]">
            <p className="mb-[16px] text-[15px] font-bold text-ink md:text-[17px]">Узнайте точную стоимость вашего ремонта</p>
            <button type="button" onClick={openModal} className="btn btn-primary">Рассчитать стоимость</button>
          </div>
        </div>
      </section>
    </>
  );
}
