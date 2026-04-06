"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function ServiceActions({ serviceId, environmentId, projectId }: { serviceId: string; environmentId: string; projectId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run(action: "deploy" | "redeploy" | "restart" | "stop") {
    setBusy(action);
    setMessage(null);
    setError(null);
    const res = await fetch("/api/railway/service-action", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, serviceId, environmentId, projectId }),
    });
    const json = await res.json();
    setBusy(null);
    if (!res.ok) {
      setError(json.error || "Action failed");
      return;
    }
    setMessage(`${action} triggered successfully.`);
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => run("deploy")} disabled={!!busy}>Deploy</Button>
        <Button variant="secondary" onClick={() => run("redeploy")} disabled={!!busy}>Redeploy</Button>
        <Button variant="ghost" onClick={() => run("restart")} disabled={!!busy}>Restart</Button>
        <Button variant="danger" onClick={() => run("stop")} disabled={!!busy}>Stop</Button>
      </div>
      {busy && <p className="text-sm text-slate-400">Running {busy}…</p>}
      {message && <p className="text-sm text-emerald-400">{message}</p>}
      {error && <p className="text-sm text-rose-400">{error}</p>}
    </div>
  );
}
