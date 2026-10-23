import { notFound } from "next/navigation";
import { AdminConsole } from "@/components/admin-console";
import { resources } from "@/lib/cms-shared";
export default async function AdminSection({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (![...resources, "media", "inquiries", "users"].includes(section))
    notFound();
  return <AdminConsole section={section} />;
}
