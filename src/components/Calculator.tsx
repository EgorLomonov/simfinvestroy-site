import { useState } from 'react';
import { reachGoal } from '../lib/metrica';
import { calcObjectTypes, calcRates, materialsRatio } from '../data/calcConfig';

const fmt = (n: number) => new Intl.NumberFormat('ru-RU').format(n);

interface CalculatorProps {
  onGetEstimate?: (params: {
    objectType: string;
    area: number;
    typeLabel: string;
    pricePerM: number;
    materials: boolean;
    wishes: string;
  }) => void;
}

export default function Calculator({ onGetEstimate }: CalculatorProps) {
  const [objectType, setObjectType] = useState(calcObjectTypes[0]);
  const [area, setArea] = useState(60);
  const [type, setType] = useState('capital');
  const [materials, setMaterials] = useState(true);
  const [wishes, setWishes] = useState('');

  const rate = calcRates.find((r) => r.id === type) ?? calcRates[2];
  const workCost = area * rate.price;
  const materialsCost = materials ? Math.round(workCost * materialsRatio) : 0;
  const total = workCost + materialsCost;

  return (
    <section id="calculator" className="py-14 md:py-20">
      <div className="container-site">
        <div className="mx-auto max-w-2xl rounded-card border border-line bg-white p-6 shadow-card md:p-8">
          <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
            Рассчитайте примерную стоимость ремонта
          </h2>
          <p className="mt-1 text-muted">
            Ответьте на несколько вопросов и получите предварительный расчёт.
          </p>

          {/* Тип объекта */}
          <div className="mt-8">
            <div className="font-semibold text-ink">Тип объекта</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {calcObjectTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setObjectType(t)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    objectType === t
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-white text-ink hover:border-primary'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Площадь */}
          <div className="mt-8">
            <label htmlFor="calc-area" className="font-semibold text-ink">
              Площадь, м²
            </label>
            <div className="mt-3 flex items-center gap-3">
              <input
                id="calc-area"
                type="number"
                min={20}
                max={400}
                value={area}
                inputMode="numeric"
                onChange={(e) =>
                  setArea(Math.min(400, Math.max(20, Number(e.target.value) || 20)))
                }
                className="form-input w-28"
              />
              <input
                type="range"
                min={20}
                max={400}
                step={1}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full flex-1 accent-primary"
                aria-label="Площадь"
              />
            </div>
            <div className="flex justify-between text-xs text-muted">
              <span>20 м²</span>
              <span>200 м²</span>
              <span>400 м²</span>
            </div>
          </div>

          {/* Тип ремонта */}
          <div className="mt-8">
            <div className="font-semibold text-ink">Тип ремонта</div>
            <div className="mt-3 space-y-2">
              {calcRates.map((r) => (
                <label
                  key={r.id}
                  className={`flex cursor-pointer items-center justify-between rounded-btn border px-4 py-3 transition ${
                    type === r.id
                      ? 'border-primary bg-primary/5'
                      : 'border-line hover:border-primary'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        type === r.id ? 'border-primary' : 'border-line'
                      }`}
                    >
                      {type === r.id && (
                        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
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
            <div className="font-semibold text-ink">Материалы</div>
            <div className="mt-3 space-y-2">
              {[
                { value: true, label: 'Материалы включены в расчёт' },
                { value: false, label: 'Только стоимость работ' },
              ].map((opt) => (
                <label
                  key={String(opt.value)}
                  className={`flex cursor-pointer items-center gap-3 rounded-btn border px-4 py-3 transition ${
                    materials === opt.value
                      ? 'border-primary bg-primary/5'
                      : 'border-line hover:border-primary'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      materials === opt.value ? 'border-primary' : 'border-line'
                    }`}
                  >
                    {materials === opt.value && (
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    )}
                  </span>
                  <span className="font-semibold text-ink">{opt.label}</span>
                  <input
                    type="radio"
                    name="materials"
                    checked={materials === opt.value}
                    onChange={() => setMaterials(opt.value)}
                    className="sr-only"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Пожелания */}
          <div className="mt-6">
            <label htmlFor="calc-wishes" className="font-semibold text-ink">
              Дополнительные пожелания
            </label>
            <textarea
              id="calc-wishes"
              value={wishes}
              onChange={(e) => setWishes(e.target.value)}
              className="form-input mt-3 min-h-20 resize-y"
              placeholder="Например, нужна перепланировка"
              rows={2}
              maxLength={300}
            />
          </div>

          {/* Результат */}
          <div className="mt-6 rounded-card border border-line bg-surface-soft p-5">
            <div className="text-sm text-muted">Предварительная стоимость</div>
            <div className="mt-1 text-3xl font-extrabold text-ink md:text-4xl">
              {fmt(total)} ₽
            </div>

            <dl className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Тип объекта</dt>
                <dd className="font-semibold text-ink">{objectType}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Площадь</dt>
                <dd className="font-semibold text-ink">{area} м²</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Вид ремонта</dt>
                <dd className="font-semibold text-ink">{rate.label}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Стоимость работ</dt>
                <dd className="font-semibold text-ink">{fmt(workCost)} ₽</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Материалы</dt>
                <dd className="font-semibold text-ink">
                  {materials ? `${fmt(materialsCost)} ₽` : 'не включены'}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                reachGoal('calc');
                onGetEstimate?.({
                  objectType,
                  area,
                  typeLabel: rate.label,
                  pricePerM: rate.price,
                  materials,
                  wishes,
                });
              }}
              className="btn btn-primary mt-6 w-full"
            >
              Получить точную смету →
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Расчёт является предварительным. Точная стоимость определяется
              после осмотра объекта и согласования сметы.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
