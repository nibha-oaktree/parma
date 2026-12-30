import { adminIdentity } from "@/lib/admin-auth";
import { OwnerCalendar } from "@/components/owner-calendar";

export const dynamic = "force-dynamic";
export default async function CalendarPage(){
  const user = await adminIdentity();
  if (user?.role !== "owner") return <p>Owner access is required.</p>;
  return <OwnerCalendar />;
}
