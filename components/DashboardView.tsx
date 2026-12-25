"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore, type AuthUser } from "@/store/auth-store";

export default function DashboardView({ initialUser }: { initialUser: AuthUser }) {
  const router = useRouter();
  const { user, setUser, clearUser } = useAuthStore();

  // The store is in memory, so fill it again after a page refresh.
  useEffect(() => {
    setUser(initialUser);
  }, [initialUser, setUser]);

  async function logout() {
    const { error } = await createClient().auth.signOut();
    if (error) return alert(error.message);
    clearUser();
    router.replace("/login");
    router.refresh();
  }

  if (!user) return <p>Loading...</p>;

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>UID: {user.uid}</p>
      <button onClick={logout}>Log out</button>
    </main>
  );
}
