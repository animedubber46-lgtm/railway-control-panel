"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const body = Object.fromEntries(formData.entries());
    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(json.error || "Something went wrong");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <h1 className="text-2xl font-semibold">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p className="mt-2 text-sm text-slate-400">
        {mode === "login" ? "Login to manage Railway deployments." : "Start your own Railway deployment dashboard."}
      </p>
      <form action={onSubmit} className="mt-6 space-y-4">
        {mode === "register" && (
          <div>
            <label className="mb-2 block text-sm text-slate-300">Name</label>
            <input name="name" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
          </div>
        )}
        <div>
          <label className="mb-2 block text-sm text-slate-300">Email</label>
          <input type="email" name="email" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <input type="password" name="password" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <Button className="w-full" disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}</Button>
      </form>
    </Card>
  );
}
