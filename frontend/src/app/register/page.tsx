import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { PUBLIC_DEMO } from "@/lib/demo";

export default function RegisterPage() {
  if (PUBLIC_DEMO) redirect("/");
  return <AuthForm mode="register" />;
}
