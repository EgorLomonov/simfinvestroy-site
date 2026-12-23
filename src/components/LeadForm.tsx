import { useEffect, useRef, useState, type ChangeEvent } from 'react';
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

interface Attachment {
  filename: string;
  mime: string;
  data: string;
}

interface LeadFormProps {
  prefill?: {
    objectType: string;
    area: number;
    typeLabel: string;
    pricePerM: number;
    materials: boolean;
    wishes: string;
  } | null;
}

export default function LeadForm({ prefill }: LeadFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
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
      setValue('objectType', prefill.objectType, { shouldDirty: true });
      const comment =
        `Площадь: ${prefill.area} м², вид: ${prefill.typeLabel} (${prefill.pricePerM} ₽/м²), ` +
        `${prefill.materials ? 'материалы включены' : 'только работы'}` +
        (prefill.wishes ? `. Пожелания: ${prefill.wishes}` : '');
      setValue('comment', comment, { shouldDirty: true });
    }
  }, [prefill, setValue]);

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError(null);
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/heic',
      'image/heif',
      'application/pdf',
    ];
    if (!allowed.includes(file.type)) {
      setFileError('Файл должен быть изображением или PDF');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFileError('Файл не должен превышать 2 МБ');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result).split(',')[1] ?? '';
      setAttachment({ filename: file.name, mime: file.type, data });
    };
    reader.readAsDataURL(file);
  };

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
        attachment: attachment ?? undefined,
        page: window.location.pathname,
        ts: startedAt.current,
        website: values.website,
      });
      setSuccess(true);
      reachGoal('lead');
      reset();
      setAttachment(null);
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
    <section id="contact" className="pb-[28px]">
      <div className="container-site">
        <div className="rounded-[15px] bg-[#eeeae1] p-5 md:grid md:grid-cols-[44%_56%] md:items-center md:gap-5 md:rounded-[17px] md:p-[21px_42px]">
          <div className="mb-5 md:mb-0">
            <h2 className="mb-2 text-[23px] md:text-[26px]">
              Узнайте стоимость вашего ремонта
            </h2>
            <p className="max-w-[350px] text-[12px] text-muted md:text-[13px]">
              Оставьте заявку, и мы подготовим индивидуальный расчёт в ближайшее
              время.
            </p>
          </div>

          <form className="text-left" onSubmit={handleSubmit(submit)} noValidate>
            <div className="space-y-2.5">
              <div className="grid gap-2.5 sm:grid-cols-2">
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
                  className="form-input min-h-[72px] resize-y"
                  placeholder="Комментарий (необязательно)"
                  rows={2}
                  maxLength={500}
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block">
                  <span className="text-[11px] font-semibold text-ink">
                    Фото или планировка (необязательно, до 2 МБ)
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf"
                    onChange={onFileChange}
                    className="mt-1.5 block w-full text-[12px] text-muted file:mr-3 file:rounded-md file:border-0 file:bg-primary/15 file:px-3 file:py-1.5 file:text-[12px] file:font-semibold file:text-ink"
                    disabled={isSubmitting}
                  />
                </label>
                {attachment && (
                  <p className="mt-1 text-[11px] text-green-700">
                    Прикреплено: {attachment.filename}
                  </p>
                )}
                {fileError && (
                  <p className="mt-1 text-[11px] text-red-500">{fileError}</p>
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

              <label className="flex cursor-pointer items-start gap-2 text-[11px] text-muted">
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
                <p className="px-1 text-[11px] text-red-500">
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
                  Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее
                  время.
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Отправка…' : 'Получить расчёт'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
