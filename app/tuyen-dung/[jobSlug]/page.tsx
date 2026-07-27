import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobDetail } from "@/components/backend-detail";
import SitePage from "@/components/site/site-page";
import { getJob, listJobs } from "@/src/server/repositories/jobs";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { items } = await listJobs({ limit: 100, offset: 0, published: true });
  return items.map(({ slug: jobSlug }) => ({ jobSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ jobSlug: string }>;
}): Promise<Metadata> {
  const { jobSlug } = await params;
  const job = await getJob(jobSlug);
  if (!job?.published) return {};
  const canonicalUrl = `/tuyen-dung/${job.slug}/`;

  return {
    title: job.title,
    description: job.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      title: job.title,
      description: job.description,
      url: canonicalUrl,
      images: job.imageUrl ? [{ url: job.imageUrl, alt: job.title }] : [],
    },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ jobSlug: string }>;
}) {
  const { jobSlug } = await params;
  const job = await getJob(jobSlug);
  if (!job?.published) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description || job.title,
    datePosted: job.createdAt.toISOString(),
    validThrough: job.closesAt?.toISOString(),
    employmentType: job.employmentType.toUpperCase().replace(/-/g, "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: "Bún Quê Cô Nga",
      logo: "/apps/uploads/2018/09/logo.png",
    },
    jobLocation: job.location
      ? {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressLocality: job.location },
        }
      : undefined,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: "/" },
      { "@type": "ListItem", position: 2, name: "Tuyển dụng", item: "/tuyen-dung/" },
      {
        "@type": "ListItem",
        position: 3,
        name: job.title,
        item: `/tuyen-dung/${job.slug}/`,
      },
    ],
  };

  return (
    <SitePage bodyClass="single-post wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-js hfeed woocommerce-active">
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
      <JobDetail job={job} />
    </SitePage>
  );
}
