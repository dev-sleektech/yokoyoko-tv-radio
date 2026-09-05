import AdminPageHeader from "@/components/admin/AdminPageHeader";
import NewsForm from "@/components/admin/NewsForm";
import { createNewsPost } from "@/lib/actions/news";

export default function NewNewsPostPage() {
  return (
    <div>
      <AdminPageHeader title="Add News Post" />
      <NewsForm action={createNewsPost} submitLabel="Create Post" />
    </div>
  );
}
