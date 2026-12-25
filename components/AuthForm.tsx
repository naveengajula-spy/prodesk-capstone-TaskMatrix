"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/store/auth-store";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const supabase = createClient();
    const email = form.email.trim();
    const { data, error } = isRegister
      ? await supabase.auth.signUp({
          email,
          password: form.password,
          options: { data: { name: form.name.trim() } },
        })
      : await supabase.auth.signInWithPassword({ email, password: form.password });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    // No session means Supabase is waiting for email confirmation.
    if (!data.session || !data.user) {
      setMessage("Check your email to confirm your account, then log in.");
      setLoading(false);
      return;
    }

    setUser({
      uid: data.user.id,
      name: data.user.user_metadata.name ?? "",
      email: data.user.email ?? "",
    });
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <main>
      <h1>{isRegister ? "Create account" : "Log in"}</h1>
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <p>
            <label htmlFor="name">Name</label>
            <br />
            <input id="name" required autoComplete="name" value={form.name}
              onChange={(e) => update("name", e.target.value)} />
          </p>
        )}
        <p>
          <label htmlFor="email">Email</label>
          <br />
          <input id="email" type="email" required autoComplete="email" value={form.email}
            onChange={(e) => update("email", e.target.value)} />
        </p>
        <p>
          <label htmlFor="password">Password</label>
          <br />
          <input id="password" type="password" required minLength={6}
            autoComplete={isRegister ? "new-password" : "current-password"}
            value={form.password} onChange={(e) => update("password", e.target.value)} />
        </p>
        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : isRegister ? "Register" : "Log in"}
        </button>
      </form>
      {message && <p role="alert">{message}</p>}
      <p>
        {isRegister ? (
          <Link href="/login">Already have an account? Log in</Link>
        ) : (
          <Link href="/register">New here? Create an account</Link>
        )}
      </p>
    </main>
  );
}
