import { contacts } from '../data/contacts';

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-coffee" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 text-coffee" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
  );
}

export default function Contacts() {
  return (
    <section id="contacts" className="py-14 md:py-20">
      <div className="container-site">
        <div className="mx-auto max-w-3xl rounded-card border border-line bg-white p-6 shadow-card md:p-10">
          <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
            Свяжитесь с нами
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={`tel:${contacts.phone1Href}`}
              className="flex items-center gap-3 rounded-btn border border-line px-4 py-3 font-semibold text-ink transition hover:border-primary hover:text-primary"
            >
              <PhoneIcon />
              {contacts.phone1}
            </a>
            <a
              href={`mailto:${contacts.email}`}
              className="flex items-center gap-3 rounded-btn border border-line px-4 py-3 font-semibold text-ink transition hover:border-primary hover:text-primary"
            >
              <MailIcon />
              {contacts.email}
            </a>
            {contacts.whatsapp && (
              <a
                href={contacts.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-btn border border-line px-4 py-3 font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                WhatsApp
              </a>
            )}
            {contacts.telegram && (
              <a
                href={contacts.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-btn border border-line px-4 py-3 font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                Telegram
              </a>
            )}
          </div>

          <dl className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Регион работы</dt>
              <dd className="font-semibold text-ink">
                Симферополь и Республика Крым
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">График работы</dt>
              <dd className="font-semibold text-ink">{contacts.hours}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Адрес</dt>
              <dd className="font-semibold text-ink">{contacts.address}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
