import { requireAdmin } from "@/lib/admin-guard";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import NewsForm from "@/components/admin/NewsForm";
import { createNewsPost } from "@/lib/actions/news";

export default async function NewNewsPostPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  return (
    <div>
      <AdminPageHeader title="Add News Post" />
      <NewsForm action={createNewsPost} submitLabel="Create Post" />
    </div>
  );
}
