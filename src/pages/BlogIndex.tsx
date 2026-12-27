import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { blogPosts } from '../data/blogPosts';
import { SITE_URL } from '../data/site';

export default function BlogIndex() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Статьи о ремонте',
    url: `${SITE_URL}/stati`,
    itemListElement: blogPosts.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.title,
      url: `${SITE_URL}/blog/${b.slug}`,
    })),
  };

  return (
    <>
      <Seo
        title="Статьи о ремонте — СимфИнвестСтрой"
        description="Полезные статьи о ремонте квартир: стоимость, косметический и капитальный ремонт, выбор подрядчика, смета и сроки."
        canonical={`${SITE_URL}/stati`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="pb-[46px] pt-[104px] md:pt-[128px]">
        <div className="container-site max-w-[860px]">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Статьи</span>
          </nav>

          <h1 className="mb-[16px] md:mb-[20px]">Статьи о ремонте</h1>
          <p className="mb-[28px] max-w-[640px] text-[16px] leading-[1.6] text-body md:text-[17px]">
            Разбираем главные вопросы о ремонте: сколько стоит, что выбрать, как не переплатить и на что обратить внимание при выборе подрядчика.
          </p>

          <div className="space-y-3">
            {blogPosts.map((b) => (
              <Link
                key={b.slug}
                to={`/blog/${b.slug}`}
                className="block rounded-[15px] border border-line bg-white p-5 transition hover:border-primary/40"
              >
                <h2 className="text-[16px] leading-tight md:text-[18px]">{b.title}</h2>
                <time dateTime={b.date} className="mt-1.5 block text-[12px] text-muted">
                  {new Date(b.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                </time>
                <p className="mt-2 text-[14px] leading-[1.6] text-body">{b.description}</p>
                <span className="mt-2 inline-block text-[13px] font-semibold text-primary">Читать →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
