"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type RailwayOption = {
  id: string;
  name: string;
  environments: Array<{ id: string; name: string }>;
  services: Array<{ id: string; name: string }>;
};

export function ProjectForm({ railwayProjects }: { railwayProjects: RailwayOption[] }) {
  const router = useRouter();
  const [selectedProjectId, setSelectedProjectId] = useState(railwayProjects[0]?.id ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedProject = useMemo(
    () => railwayProjects.find((item) => item.id === selectedProjectId),
    [railwayProjects, selectedProjectId],
  );

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const envText = String(formData.get("envText") || "").trim();
    const envVars: Record<string, string> = {};
    envText.split("\n").forEach((line) => {
      const [k, ...rest] = line.split("=");
      if (k?.trim()) envVars[k.trim()] = rest.join("=").trim();
    });

    const body = {
      name: formData.get("name"),
      description: formData.get("description"),
      runtime: formData.get("runtime"),
      sourceType: formData.get("sourceType"),
      sourceValue: formData.get("sourceValue"),
      railwayProjectId: formData.get("railwayProjectId"),
      railwayServiceId: formData.get("railwayServiceId"),
      railwayEnvId: formData.get("railwayEnvId"),
      buildCommand: formData.get("buildCommand"),
      startCommand: formData.get("startCommand"),
      rootDirectory: formData.get("rootDirectory"),
      envVars,
      tags: String(formData.get("tags") || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(json.error || "Failed to create project");
      return;
    }
    router.push(`/dashboard/projects/${json.project.id}`);
  }

  return (
    <Card>
      <h1 className="text-2xl font-semibold">Create a project</h1>
      <p className="mt-2 text-sm text-slate-400">Create a dashboard entry and link it to an existing Railway project/service.</p>
      <form action={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Project name</label>
          <input name="name" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Runtime</label>
          <select name="runtime" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
            <option value="PYTHON_BOT">Python bot</option>
            <option value="PYTHON_WEB">Python web app</option>
            <option value="NODE_APP">Node.js app</option>
            <option value="DOCKER_APP">Docker app</option>
            <option value="WORKER">Background worker</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-slate-300">Description</label>
          <textarea name="description" rows={3} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Source type</label>
          <select name="sourceType" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
            <option value="github">GitHub repo</option>
            <option value="zip">ZIP upload reference</option>
            <option value="template">Template</option>
            <option value="manual">Manual config</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Source value</label>
          <input name="sourceValue" placeholder="Repo URL or template name" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Railway project</label>
          <select name="railwayProjectId" value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
            <option value="">Not linked</option>
            {railwayProjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Railway service</label>
          <select name="railwayServiceId" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
            <option value="">Not linked</option>
            {selectedProject?.services.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Environment</label>
          <select name="railwayEnvId" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
            <option value="">Not linked</option>
            {selectedProject?.environments.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Root directory</label>
          <input name="rootDirectory" placeholder="/ or apps/bot" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Build command</label>
          <input name="buildCommand" placeholder="pip install -r requirements.txt" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Start command</label>
          <input name="startCommand" placeholder="python bot.py" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-slate-300">Environment variables (KEY=value)</label>
          <textarea name="envText" rows={6} placeholder={`API_ID=12345\nBOT_TOKEN=...\nMONGO_URI=...`} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm" />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-slate-300">Tags</label>
          <input name="tags" placeholder="telegram, pyrogram, production" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3" />
        </div>
        {error && <p className="md:col-span-2 text-sm text-rose-400">{error}</p>}
        <div className="md:col-span-2">
          <Button disabled={loading}>{loading ? "Creating..." : "Create project"}</Button>
        </div>
      </form>
    </Card>
  );
}
