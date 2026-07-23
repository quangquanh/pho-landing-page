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
  return job?.published
    ? { title: job.title, description: job.description }
    : {};
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ jobSlug: string }>;
}) {
  const { jobSlug } = await params;
  const job = await getJob(jobSlug);
  if (!job?.published) notFound();

  return (
    <SitePage bodyClass="single-post wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-js hfeed woocommerce-active">
      <JobDetail job={job} />
    </SitePage>
  );
}
