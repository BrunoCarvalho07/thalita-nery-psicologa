import { redirect } from "next/navigation";
import { DashboardClient } from "@/components/panel/DashboardClient";
import { getServerSession } from "@/lib/auth";

export default async function PainelPage() {
  const session = await getServerSession();
  if (!session) redirect("/painel/login");
  return <DashboardClient userName={session.name} />;
}
