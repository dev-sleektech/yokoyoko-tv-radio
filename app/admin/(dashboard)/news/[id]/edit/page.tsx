import { requireAdmin } from "@/lib/admin-guard";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import NewsForm from "@/components/admin/NewsForm";
import { updateNewsPost } from "@/lib/actions/news";

export default async function EditNewsPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const { id } = await params;
  const post = await prisma.newsPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div>
      <AdminPageHeader title="Edit News Post" />
      <NewsForm action={updateNewsPost.bind(null, id)} initial={post} submitLabel="Save Changes" />
    </div>
  );
}
