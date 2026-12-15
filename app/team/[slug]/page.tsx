import { notFound } from "next/navigation";
import { site } from "@/data";
import TeamDetail from "../../component/section/details/TeamDetail";

export const instant = false;

export function generateStaticParams() {
  return site.team.members.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = site.team.members.find((item) => item.slug === slug);

  if (!member) notFound();

  const others = site.team.members.filter((item) => item.slug !== slug);

  return <TeamDetail member={member} others={others} />;
}
