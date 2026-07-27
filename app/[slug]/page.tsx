import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/backend-detail";
import SitePage from "@/components/site/site-page";
import {
  articleDetails,
  isArticleSlug,
} from "@/src/lib/detail-repository";
import {
  getArticle,
  listArticles,
} from "@/src/server/repositories/articles";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { items } = await listArticles({ limit: 100, offset: 0, published: true });
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article?.published) return {};
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  const image = article.ogImageUrl || article.imageUrl;

  return {
    title,
    description,
    alternates: { canonical: article.canonicalUrl || `/${article.slug}/` },
    robots: {
      index: !article.noIndex,
      follow: !article.noIndex,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: article.canonicalUrl || `/${article.slug}/`,
      publishedTime: (article.publishedAt ?? article.createdAt).toISOString(),
      modifiedTime: article.updatedAt.toISOString(),
      images: image ? [{ url: image, alt: article.title }] : [],
    },
  };
}

export default async function StaticSnapshotPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article?.published) notFound();
  const isSnapshotArticle = isArticleSlug(slug);
  const bodyClass = isSnapshotArticle
    ? articleDetails[slug].bodyClass
    : "single-post wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-js hfeed woocommerce-active";
  const articleImages = [
    article.ogImageUrl || article.imageUrl,
  ].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    image: [...new Set(articleImages)],
    datePublished: (article.publishedAt ?? article.createdAt).toISOString(),
    dateModified: article.updatedAt.toISOString(),
    mainEntityOfPage: article.canonicalUrl || `/${article.slug}/`,
    publisher: {
      "@type": "Organization",
      name: "Bún Quê Cô Nga",
      logo: {
        "@type": "ImageObject",
        url: "/apps/uploads/2018/09/logo.png",
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: "/" },
      { "@type": "ListItem", position: 2, name: "Tin tức", item: "/tin-tuc/" },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `/${article.slug}/`,
      },
    ],
  };

  return (
    <SitePage bodyClass={bodyClass}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleDetail article={article} />
    </SitePage>
  );
}
