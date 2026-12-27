import { useEffect, useMemo, useRef, useState } from 'react';
import { sendRequest } from '../lib/requests';
import { reachGoal } from '../lib/metrica';
import { formatPhone } from '../lib/phone';
import { calcObjectTypes, calcRates, materialsRatio } from '../data/calcConfig';

const STORAGE_KEY = 'leadWizard_v1';

interface WizardState {
  step: 1 | 2;
  skipped: boolean;
  objectType: string;
  area: number;
  repairType: string;
  materials: boolean;
  name: string;
  phone: string;
  consent: boolean;
}

const DEFAULT_STATE: WizardState = {
  step: 1,
  skipped: false,
  objectType: 'Квартира',
  area: 60,
  repairType: 'capital',
  materials: true,
  name: '',
  phone: '',
  consent: false,
};

function loadState(): WizardState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return DEFAULT_STATE;
}

const money = (n: number) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;

interface LeadWizardProps {
  open: boolean;
  onClose: () => void;
}

export default function LeadWizard({ open, onClose }: LeadWizardProps) {
  const [state, setState] = useState<WizardState>(() => loadState());
  const [errors, setErrors] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);

  const rate = calcRates.find((r) => r.id === state.repairType) ?? calcRates[2];

  const estimate = useMemo(() => {
    const works = state.area * rate.price;
    const materials = state.materials ? works * materialsRatio : 0;
    return {
      works: Math.round(works),
      materials: Math.round(materials),
      total: Math.round(works + materials),
    };
  }, [state.area, rate.price, state.materials]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const update = (patch: Partial<WizardState>) => setState((s) => ({ ...s, ...patch }));

  const buildComment = () => {
    if (state.skipped) return '';
    return `Площадь: ${state.area} м², вид: ${rate.label} (${rate.price} ₽/м²), ${
      state.materials ? 'материалы включены' : 'только работы'
    }, итог: ${estimate.total} ₽`;
  };

  const validate = () => {
    const errs: typeof errors = {};
    if (state.name.trim().length < 2) errs.name = 'Введите имя';
    if (state.phone.replace(/\D/g, '').length !== 11) errs.phone = 'Введите номер полностью';
    if (!state.consent) errs.consent = 'Нужно согласие на обработку данных';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setServerError(null);
    try {
      await sendRequest({
        name: state.name.trim(),
        phone: state.phone,
        city: 'Симферополь',
        kvm: String(state.area),
        objectType: state.objectType,
        comment: buildComment(),
        page: window.location.pathname,
        ts: startedAt.current,
        website: honeypot.current?.value ?? '',
      });
      reachGoal('lead');
      window.localStorage.removeItem(STORAGE_KEY);
      setSuccess(true);
      setState(DEFAULT_STATE);
      startedAt.current = Date.now();
    } catch (error) {
      setServerError(
        error instanceof Error && error.message
          ? error.message
          : 'Не удалось отправить. Попробуйте ещё раз.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1500] flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-[18px] bg-[#faf9f6] p-5 shadow-2xl sm:rounded-[18px] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {state.step === 1 ? 'Шаг 1 из 2' : 'Шаг 2 из 2'}
            </div>
            <h2 className="mt-1 text-[20px] leading-tight md:text-[24px]">
              {success
                ? 'Заявка отправлена'
                : state.step === 1
                  ? 'Рассчитайте стоимость ремонта'
                  : 'Ваш расчёт'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-cream text-[18px] leading-none text-ink transition hover:bg-line"
          >
            ✕
          </button>
        </div>

        {success ? (
          <div className="py-6 text-center">
            <p className="text-[16px] leading-relaxed text-body">
              Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.
            </p>
            <button type="button" onClick={onClose} className="btn btn-primary mt-5">
              Готово
            </button>
          </div>
        ) : state.step === 1 ? (
          <div>
            {/* Тип объекта */}
            <div className="mb-4">
              <span className="mb-2 block text-sm font-bold text-ink">Тип объекта</span>
              <div className="grid grid-cols-3 gap-2">
                {calcObjectTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => update({ objectType: t })}
                    className={`rounded-[10px] border px-2 py-2.5 text-[12px] font-semibold transition md:text-[13px] ${
                      state.objectType === t
                        ? 'border-primary bg-primary text-white'
                        : 'border-line bg-white text-ink hover:border-primary/50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Площадь */}
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-bold text-ink">Площадь, м²</span>
                <span className="text-[15px] font-extrabold text-ink">{state.area}</span>
              </div>
              <input
                type="range"
                min={20}
                max={200}
                step={1}
                value={state.area}
                onChange={(e) => update({ area: Number(e.target.value) })}
                className="w-full accent-primary"
                aria-label="Площадь"
              />
              <div className="mt-1 flex justify-between text-[11px] text-muted">
                <span>20 м²</span>
                <span>200 м²</span>
              </div>
            </div>

            {/* Тип ремонта */}
            <div className="mb-4">
              <span className="mb-2 block text-sm font-bold text-ink">Тип ремонта</span>
              <div className="grid grid-cols-2 gap-2">
                {calcRates.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => update({ repairType: r.id })}
                    className={`rounded-[10px] border px-3 py-2.5 text-left transition ${
                      state.repairType === r.id
                        ? 'border-primary bg-primary/10'
                        : 'border-line bg-white hover:border-primary/50'
                    }`}
                  >
                    <span className="block text-[13px] font-bold text-ink">{r.label}</span>
                    <span className="text-[12px] text-muted">{money(r.price)}/м²</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Материалы */}
            <label className="mb-4 flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input
                type="checkbox"
                className="h-4 w-4 accent-primary"
                checked={state.materials}
                onChange={(e) => update({ materials: e.target.checked })}
              />
              Материалы включены в расчёт
            </label>

            {/* Итог */}
            <div className="mb-5 rounded-[12px] bg-cream p-4">
              <div className="flex items-center justify-between text-sm text-muted">
                <span>Стоимость работ</span>
                <span className="font-bold text-ink">{money(estimate.works)}</span>
              </div>
              {state.materials && (
                <div className="mt-1 flex items-center justify-between text-sm text-muted">
                  <span>Материалы</span>
                  <span className="font-bold text-ink">{money(estimate.materials)}</span>
                </div>
              )}
              <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                <span className="text-sm font-bold text-ink">Итого</span>
                <span className="text-[20px] font-extrabold text-ink">{money(estimate.total)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => update({ step: 2, skipped: true })}
                className="btn btn-light order-2 sm:order-1"
              >
                Пропустить
              </button>
              <button
                type="button"
                onClick={() => update({ step: 2, skipped: false })}
                className="btn btn-primary order-1 sm:order-2 sm:flex-1"
              >
                Продолжить →
              </button>
            </div>
          </div>
        ) : (
          <div>
            {!state.skipped && (
              <div className="mb-4 rounded-[12px] bg-cream p-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-body">
                    {state.objectType}, {state.area} м², {rate.label}
                  </span>
                  <span className="font-extrabold text-ink">{money(estimate.total)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => update({ step: 1 })}
                  className="mt-2 text-xs font-semibold text-primary underline"
                >
                  Изменить
                </button>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  value={state.name}
                  onChange={(e) => update({ name: e.target.value })}
                  className="form-input"
                  placeholder="Ваше имя"
                  autoComplete="name"
                  maxLength={60}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 px-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="tel"
                  inputMode="tel"
                  value={state.phone}
                  onChange={(e) => update({ phone: formatPhone(e.target.value) })}
                  className="form-input"
                  placeholder="+7 (999) 99-99-99"
                  autoComplete="tel"
                  maxLength={18}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="mt-1 px-1 text-xs text-red-500">{errors.phone}</p>}
              </div>

              <input
                ref={honeypot}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <label className="flex cursor-pointer items-start gap-2 text-xs text-muted">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-primary"
                  checked={state.consent}
                  onChange={(e) => update({ consent: e.target.checked })}
                />
                <span>
                  Согласен с{' '}
                  <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    политикой обработки персональных данных
                  </a>
                </span>
              </label>
              {errors.consent && <p className="px-1 text-xs text-red-500">{errors.consent}</p>}

              {serverError && (
                <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-500">
                  {serverError}
                </p>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => update({ step: 1 })}
                  className="btn btn-light"
                >
                  Назад
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={submitting}
                  className="btn btn-primary flex-1"
                >
                  {submitting ? 'Отправка…' : 'Получить расчёт'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
