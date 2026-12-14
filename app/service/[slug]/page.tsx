import { notFound } from "next/navigation";
import { site } from "@/data";
import ServiceDetail from "../../component/section/details/ServiceDetail";

export const instant = false;

export function generateStaticParams() {
  return site.service.services.map((service) => ({
    slug: service.slug.replace(/^\/+/, ""),
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = site.service.services.find(
    (item) => item.slug.replace(/^\/+/, "") === slug
  );
  const detail = site.service.details.find((item) => item.id === slug);

  if (!service || !detail) notFound();

  return <ServiceDetail service={service} detail={detail} />;
}
