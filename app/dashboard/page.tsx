import { redirect } from "next/navigation";
import DashboardView from "@/components/DashboardView";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  // Second check, in case the proxy matcher is ever changed by mistake.
  if (!data?.claims) redirect("/login");

  const { sub, email, user_metadata } = data.claims;

  return (
    <DashboardView
      initialUser={{ uid: sub, email: email ?? "", name: user_metadata?.name ?? "" }}
    />
  );
}
