"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") || "").trim(),
      password: String(form.get("password") || ""),
    });

    if (authError || !data.user) {
      setError(authError?.message || "Sign in failed.");
      setLoading(false);
      return;
    }

    const { data: role } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (role?.role !== "admin") {
      await supabase.auth.signOut();
      setError("This account does not have admin access.");
      setLoading(false);
      return;
    }

    const requested = new URLSearchParams(window.location.search).get("next");
    router.replace(requested?.startsWith("/") && !requested.startsWith("//") ? requested : "/admin");
    router.refresh();
  };

  return (
    <main className="admin-login">
      <div className="admin-login-media">
        <Image src="/media/projects/tonino-lamborghini-residences/01-facade.webp" alt="" fill priority sizes="60vw" />
        <div className="admin-login-brand"><Image src="/images/fourpoints-header-logo.png" alt="FourPoints Realty" width={320} height={100} /></div>
        <div className="admin-login-copy"><span>FourPoints × BNW</span><h1>One collection.<br />One lead desk.</h1><p>Secure access to enquiries, campaign attribution and visitor insights across both experiences.</p></div>
      </div>
      <div className="admin-login-panel">
        <form onSubmit={submit}>
          <span className="admin-kicker">Secure backend access</span>
          <h2>Administrator sign in</h2>
          <p>Use the approved account connected to the existing BNW lead system.</p>
          <label><span>Email address</span><input name="email" type="email" required autoComplete="email" /></label>
          <label><span>Password</span><input name="password" type="password" required autoComplete="current-password" /></label>
          {error && <p className="admin-error" role="alert">{error}</p>}
          <button type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
          <a href="/">← Return to website</a>
        </form>
      </div>
    </main>
  );
}
