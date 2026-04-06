"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ConnectRailwayForm({ tokenHint, accountEmail }: { tokenHint?: string | null; accountEmail?: string | null }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setMessage(null);
    setError(null);
    const res = await fetch("/api/railway/connect", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: formData.get("token") }),
    });
    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(json.error || "Failed to connect Railway");
      return;
    }
    setMessage("Railway account connected.");
    router.refresh();
  }

  async function syncNow() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/railway/sync", { method: "POST" });
    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(json.error || "Sync failed");
      return;
    }
    setMessage(`Sync complete. ${json.count} projects fetched.`);
    router.refresh();
  }

  return (
    <Card id="railway">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Railway connection</h2>
          <p className="text-sm text-slate-400">Store a Railway account or workspace token securely, then sync projects and services.</p>
          {tokenHint && <p className="mt-2 text-xs text-slate-500">Connected token: {tokenHint} {accountEmail ? `• ${accountEmail}` : ""}</p>}
        </div>
        <Button variant="secondary" onClick={syncNow} disabled={loading}>Sync projects</Button>
      </div>
      <form action={onSubmit} className="mt-6 space-y-3">
        <label className="block text-sm text-slate-300">Railway API token</label>
        <input name="token" type="password" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Paste Railway token" />
        <Button disabled={loading}>{loading ? "Saving..." : tokenHint ? "Update token" : "Connect Railway"}</Button>
      </form>
      {message && <p className="mt-3 text-sm text-emerald-400">{message}</p>}
      {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
    </Card>
  );
}
