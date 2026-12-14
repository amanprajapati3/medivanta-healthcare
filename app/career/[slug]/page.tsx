import { notFound } from "next/navigation";
import { site } from "@/data";
import CareerDetail from "../../component/section/details/CareerDetail";

export const instant = false;

export function generateStaticParams() {
  return site.career.jobs.map((job) => ({
    slug: job.slug.split("/").pop() ?? job.id,
  }));
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = site.career.jobs.find((item) => item.slug.split("/").pop() === slug);
  const detail = site.career.details.find((item) => item.id === slug);

  if (!job || !detail) notFound();

  return <CareerDetail job={job} detail={detail} />;
}
