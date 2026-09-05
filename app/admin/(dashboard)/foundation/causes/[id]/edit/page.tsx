import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import FoundationCauseForm from "@/components/admin/FoundationCauseForm";
import { updateFoundationCause } from "@/lib/actions/foundation";

export default async function EditFoundationCausePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cause = await prisma.foundationCause.findUnique({ where: { id } });
  if (!cause) notFound();

  return (
    <div>
      <AdminPageHeader title="Edit Cause" />
      <FoundationCauseForm action={updateFoundationCause.bind(null, id)} initial={cause} submitLabel="Save Changes" />
    </div>
  );
}
