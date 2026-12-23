import { redirect } from "next/navigation";
import { LoginForm } from "@/components/panel/LoginForm";
import { getServerSession } from "@/lib/auth";

export default async function PainelLoginPage() {
  const session = await getServerSession();
  if (session) redirect("/painel");
  return <LoginForm />;
}
