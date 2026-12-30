import { Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from '../components/Seo';
import { getBlogPost, blogAuthor } from '../data/blogPosts';
import { howToBySlug } from '../data/howTo';
import ServicesNav from '../components/ServicesNav';
import { SITE_URL } from '../data/site';

export default function BlogPost({ slug }: { slug: string }) {
  const post = getBlogPost(slug);
  const { openModal } = useOutletContext<{ openModal: () => void }>();

  if (!post) return null;

  const howTo = howToBySlug[post.slug];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { '@type': 'Person', name: blogAuthor.name },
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
      ...(howTo
        ? [
            {
              '@type': 'HowTo',
              name: howTo.name,
              step: howTo.steps.map((s, i) => ({
                '@type': 'HowToStep',
                position: i + 1,
                name: s.name,
                text: s.text,
              })),
            },
          ]
        : []),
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
            <Link to="/stati" className="transition hover:text-primary">Статьи</Link>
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

          <div className="mt-[34px] flex items-center gap-4 rounded-[15px] bg-cream p-5">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary text-[18px] font-extrabold text-white">
              {blogAuthor.name.charAt(0)}
            </div>
            <div>
              <div className="text-[14px] font-bold text-ink">{blogAuthor.name}</div>
              <div className="text-[13px] leading-snug text-muted">{blogAuthor.role}</div>
            </div>
          </div>

          <div className="mt-[34px]">
            <ServicesNav />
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
