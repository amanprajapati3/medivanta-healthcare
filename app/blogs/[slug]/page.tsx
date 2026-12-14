import { notFound } from "next/navigation";
import { site } from "@/data";
import BlogDetail from "../../component/section/details/BlogDetail";

export const instant = false;

export function generateStaticParams() {
  return site.blog.posts.map((post) => ({
    slug: post.slug.split("/").pop() ?? post.slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = site.blog.posts.find(
    (item) => item.slug.split("/").pop() === slug
  );
  const detail = site.blog.details.find((item) => item.id === slug);

  if (!post || !detail) notFound();

  return <BlogDetail post={post} detail={detail} />;
}
