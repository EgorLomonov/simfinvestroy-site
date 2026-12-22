import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { sendRequest } from '../lib/requests';
import { reachGoal } from '../lib/metrica';
import { formatPhone } from '../lib/phone';

const objectTypes = ['Квартира', 'Частный дом', 'Коммерческое помещение'];

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Введите имя')
    .max(60, 'Слишком длинное имя'),
  phone: z
    .string()
    .refine((v) => v.replace(/\D/g, '').length === 11, 'Введите номер полностью'),
  objectType: z.string().min(1, 'Выберите тип объекта'),
  comment: z.string().max(500, 'Слишком длинный комментарий'),
  consent: z
    .boolean()
    .refine((v) => v === true, 'Нужно согласие на обработку персональных данных'),
  website: z.string().max(0, 'Ошибка отправки'),
});

type LeadValues = z.infer<typeof leadSchema>;

interface LeadFormProps {
  prefill?: {
    area: number;
    typeLabel: string;
    pricePerM: number;
    materials: boolean;
  } | null;
}

export default function LeadForm({ prefill }: LeadFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const startedAt = useRef(Date.now());

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      objectType: '',
      comment: '',
      consent: false,
      website: '',
    },
  });

  useEffect(() => {
    if (prefill) {
      setValue(
        'comment',
        `Площадь: ${prefill.area} м², вид: ${prefill.typeLabel} (${prefill.pricePerM} ₽/м²)${prefill.materials ? ', материалы включены' : ''}`,
        { shouldDirty: true }
      );
    }
  }, [prefill, setValue]);

  const submit = async (values: LeadValues) => {
    setServerError(null);
    setSuccess(false);
    try {
      await sendRequest({
        name: values.name.trim(),
        phone: values.phone,
        city: 'Симферополь',
        kvm: '',
        objectType: values.objectType,
        comment: values.comment.trim(),
        page: window.location.pathname,
        ts: startedAt.current,
        website: values.website,
      });
      setSuccess(true);
      reachGoal('lead');
      reset();
      startedAt.current = Date.now();
    } catch (error) {
      setServerError(
        error instanceof Error && error.message
          ? error.message
          : 'Не удалось отправить. Попробуйте ещё раз.'
      );
    }
  };

  return (
    <section id="lead" className="py-14 md:py-20">
      <div className="container-site">
        <div className="mx-auto max-w-2xl rounded-card border border-line bg-surface p-6 shadow-card md:p-10">
          <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
            Оставьте заявку
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Опишите задачу — перезвоним, ответим на вопросы и рассчитаем точную
            смету.
          </p>

          <form className="mt-8" onSubmit={handleSubmit(submit)} noValidate>
            <div className="space-y-3">
              <div>
                <input
                  {...register('name')}
                  type="text"
                  className="form-input"
                  placeholder="Ваше имя"
                  autoComplete="name"
                  maxLength={60}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1 px-1 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <Controller
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <input
                      ref={field.ref}
                      name={field.name}
                      value={field.value}
                      onBlur={field.onBlur}
                      onChange={(e) => field.onChange(formatPhone(e.target.value))}
                      type="tel"
                      inputMode="tel"
                      className="form-input"
                      placeholder="+7 (999) 99-99-99"
                      autoComplete="tel"
                      maxLength={18}
                      disabled={isSubmitting}
                      aria-invalid={!!errors.phone}
                    />
                  )}
                />
                {errors.phone && (
                  <p className="mt-1 px-1 text-xs text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <select
                  {...register('objectType')}
                  className="form-input"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.objectType}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Тип объекта
                  </option>
                  {objectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.objectType && (
                  <p className="mt-1 px-1 text-xs text-red-500">
                    {errors.objectType.message}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  {...register('comment')}
                  className="form-input min-h-24 resize-y"
                  placeholder="Комментарий (необязательно)"
                  rows={3}
                  maxLength={500}
                  disabled={isSubmitting}
                />
                {errors.comment && (
                  <p className="mt-1 px-1 text-xs text-red-500">
                    {errors.comment.message}
                  </p>
                )}
              </div>

              {/* Ловушка для ботов */}
              <div className="hidden" aria-hidden="true">
                <label>
                  Не заполняйте это поле
                  <input
                    {...register('website')}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              <label className="flex cursor-pointer items-start gap-2 text-xs text-muted">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-primary"
                  {...register('consent')}
                  disabled={isSubmitting}
                />
                <span>
                  Согласен с{' '}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    политикой обработки персональных данных
                  </a>
                </span>
              </label>
              {errors.consent && (
                <p className="px-1 text-xs text-red-500">
                  {errors.consent.message}
                </p>
              )}

              {serverError && (
                <p
                  role="alert"
                  className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-500"
                >
                  {serverError}
                </p>
              )}
              {success && (
                <p
                  role="status"
                  className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700"
                >
                  Заявка отправлена! Мы свяжемся с вами.
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Отправка…' : 'Отправить заявку'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
