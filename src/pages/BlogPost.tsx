import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { getBlogPost } from '../data/blogPosts';
import { SITE_URL } from '../data/site';

export default function BlogPost({ slug }: { slug: string }) {
  const post = getBlogPost(slug);
  const { openModal } = useOutletContext<{ openModal: () => void }>();

  if (!post) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { '@type': 'Organization', name: 'СимфИнвестСтрой' },
        publisher: {
          '@type': 'Organization',
          name: 'СимфИнвестСтрой',
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo-dark-310x44.png` },
        },
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Статьи', item: `${SITE_URL}/blog/${post.slug}` },
          { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <Seo
        title={post.seoTitle}
        description={post.description}
        canonical={`${SITE_URL}/blog/${post.slug}`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article className="pb-[30px] pt-[104px] md:pt-[128px]">
        <div className="container-site max-w-[820px]">
          <nav className="mb-[22px] flex items-center gap-2 text-[12px] text-muted md:text-[13px]" aria-label="Хлебные крошки">
            <Link to="/" className="transition hover:text-primary">Главная</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Статьи</span>
          </nav>

          <h1 className="mb-[16px] md:mb-[20px]">{post.title}</h1>
          <time dateTime={post.date} className="mb-[20px] block text-[13px] text-muted">
            {new Date(post.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>

          <p className="mb-[28px] text-[16px] leading-[1.7] text-body md:text-[17px]">{post.intro}</p>

          <div className="space-y-[26px]">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="mb-[10px] text-[20px] md:text-[24px]">{section.heading}</h2>
                {section.body.map((paragraph, index) => (
                  <p key={index} className="mb-[10px] text-[15px] leading-[1.7] text-body md:text-[16px]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-[34px] rounded-[15px] border border-line bg-white p-[20px] md:p-[24px]">
            <h2 className="mb-[12px] text-[18px] md:text-[20px]">Наши услуги</h2>
            <ul className="grid gap-2 sm:grid-cols-3">
              <li><Link to="/remont-kvartir" className="flex items-center justify-between gap-2 rounded-[10px] bg-cream px-4 py-3 text-[14px] font-bold text-ink transition hover:text-primary">Ремонт квартир <span aria-hidden="true">→</span></Link></li>
              <li><Link to="/remont-domov" className="flex items-center justify-between gap-2 rounded-[10px] bg-cream px-4 py-3 text-[14px] font-bold text-ink transition hover:text-primary">Ремонт домов <span aria-hidden="true">→</span></Link></li>
              <li><Link to="/remont-ofisov" className="flex items-center justify-between gap-2 rounded-[10px] bg-cream px-4 py-3 text-[14px] font-bold text-ink transition hover:text-primary">Коммерческие помещения <span aria-hidden="true">→</span></Link></li>
            </ul>
          </div>

          <div className="mt-[34px] rounded-[15px] bg-cream p-[24px] text-center md:p-[34px]">
            <p className="mb-[18px] text-[15px] font-bold text-ink md:text-[17px]">
              Нужен ремонт в Симферополе?
            </p>
            <button type="button" onClick={openModal} className="btn btn-primary">Рассчитать стоимость</button>
          </div>
        </div>
      </article>
    </>
  );
}
