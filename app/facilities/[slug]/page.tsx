import { notFound } from "next/navigation";
import { site } from "@/data";
import Breadcrumb from "../../component/common/Breadcrumb";
import FacilityDetail from "../../component/section/details/FacilityDetail";

export const instant = false;

export function generateStaticParams() {
  return site.facilities.categories.map((facility) => ({
    slug: facility.slug.replace(/^.*\//, ""),
  }));
}

export default async function FacilityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const facility = site.facilities.categories.find(
    (item) => item.slug.replace(/^.*\//, "") === slug
  );
  const detail = site.facilities.details.find((item) => item.id === slug);

  if (!facility || !detail) notFound();

  return (
    <>
      <Breadcrumb
        title={facility.title}
        current="Facilities"
        currentHref="/facilities"
        detail={facility.title}
        home="Home"
        bgImage={site.facilities.breadcrumb.bgImage}
      />
      <FacilityDetail key={facility.id} facility={facility} detail={detail} />
    </>
  );
}
