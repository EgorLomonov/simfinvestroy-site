import { useMemo, useState } from 'react';

interface Rate {
  id: string;
  label: string;
  price: number;
}

const rates: Rate[] = [
  { id: 'cherno', label: 'Черновой', price: 4500 },
  { id: 'cosmetic', label: 'Косметический', price: 6500 },
  { id: 'capital', label: 'Капитальный', price: 12000 },
  { id: 'design', label: 'Дизайнерский', price: 18000 },
];

// Ориентировочная доля материалов от стоимости работ (демонстрационная).
const MATERIALS_RATIO = 0.5;

const fmt = (n: number) => new Intl.NumberFormat('ru-RU').format(n);

export default function Calculator() {
  const [area, setArea] = useState(60);
  const [type, setType] = useState('capital');
  const [materials, setMaterials] = useState(false);
  const [copied, setCopied] = useState(false);

  const rate = rates.find((r) => r.id === type) ?? rates[2];

  const workCost = useMemo(() => area * rate.price, [area, rate]);
  const materialsCost = materials ? Math.round(workCost * MATERIALS_RATIO) : 0;
  const total = workCost + materialsCost;

  const handleCopy = async () => {
    const text = `Калькулятор ремонта: ${area} м², ${rate.label.toLowerCase()} ремонт (${fmt(
      rate.price
    )} ₽/м²)${materials ? ', с материалами' : ''} — ${fmt(total)} ₽`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API может быть недоступен — молча игнорируем.
    }
  };

  return (
    <section id="calculator" className="py-14 md:py-20">
      <div className="container-site">
        <div className="mx-auto max-w-2xl rounded-card border border-line bg-surface p-6 shadow-card md:p-8">
          <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
            Калькулятор ремонта
          </h2>
          <p className="mt-1 text-muted">Предварительный расчёт стоимости</p>

          {/* Площадь */}
          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <label htmlFor="calc-area" className="font-semibold text-ink">
                Площадь помещения
              </label>
              <span className="text-lg font-bold text-ink">{area} м²</span>
            </div>
            <input
              id="calc-area"
              type="range"
              min={20}
              max={200}
              step={1}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-3 w-full accent-[#879280]"
            />
            <div className="flex justify-between text-xs text-muted">
              <span>20 м²</span>
              <span>100 м²</span>
              <span>200 м²</span>
            </div>
          </div>

          {/* Вид ремонта */}
          <div className="mt-8">
            <div className="font-semibold text-ink">Вид ремонта</div>
            <div className="mt-3 space-y-2">
              {rates.map((r) => (
                <label
                  key={r.id}
                  className={`flex cursor-pointer items-center justify-between rounded-btn border px-4 py-3 transition ${
                    type === r.id
                      ? 'border-[#879280] bg-[#f6fff9]'
                      : 'border-line hover:border-primary'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        type === r.id ? 'border-[#879280]' : 'border-line'
                      }`}
                    >
                      {type === r.id && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#879280]" />
                      )}
                    </span>
                    <span className="font-semibold text-ink">{r.label}</span>
                  </span>
                  <span className="font-semibold text-ink">
                    {fmt(r.price)} ₽/м²
                  </span>
                  <input
                    type="radio"
                    name="repair-type"
                    value={r.id}
                    checked={type === r.id}
                    onChange={() => setType(r.id)}
                    className="sr-only"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Материалы */}
          <div className="mt-6 border-t border-line pt-6">
            <label className="flex cursor-pointer items-start justify-between gap-4">
              <span className="text-sm text-ink">
                Включить ориентировочную стоимость материалов
              </span>
              <input
                type="checkbox"
                checked={materials}
                onChange={(e) => setMaterials(e.target.checked)}
                className="mt-0.5 h-5 w-5 accent-[#879280]"
              />
            </label>
          </div>

          {/* Результат */}
          <div className="mt-6 border-t border-line pt-6">
            <div className="text-sm text-muted">Предварительная стоимость</div>
            <div className="mt-1 text-4xl font-extrabold text-ink">
              {fmt(total)} ₽
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-6 w-full rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-darker"
            >
              {copied ? 'Скопировано ✓' : 'Скопировать расчёт'}
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Демонстрационные расценки, не официальное предложение.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
