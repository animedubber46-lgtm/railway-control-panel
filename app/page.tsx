import { CheckCircle2, CloudCog, ShieldCheck, TerminalSquare } from "lucide-react";
import { Navbar } from "@/components/dashboard/navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  { icon: CloudCog, title: "Railway sync", text: "Connect a Railway token, sync projects, and inspect services and recent deployments." },
  { icon: TerminalSquare, title: "Bot-friendly deploy panel", text: "Organize Python bots, Node apps, Docker services, workers, and their env vars in one place." },
  { icon: ShieldCheck, title: "Secure token storage", text: "Railway tokens are encrypted server-side before being stored in your database." },
];

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16">
        <section className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-200">
              Deploy Python bots, Docker apps, and workers from one panel
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight md:text-6xl">
              Your own Railway-style deployment dashboard, hosted on Vercel.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              This starter gives you authentication, Railway token connection, project tracking, deployment actions, sync tools, and a dark SaaS dashboard that you can deploy straight to Vercel.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChildHref="/register">Create account</Button>
              <Button variant="secondary" asChildHref="/login">Login</Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {["Auth + Prisma", "Railway GraphQL", "Vercel-ready UI"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <Card className="space-y-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Overview</span>
                <span>Live starter</span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-sm text-slate-400">Projects</div>
                  <div className="mt-2 text-3xl font-semibold">12</div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-sm text-slate-400">Active services</div>
                  <div className="mt-2 text-3xl font-semibold">8</div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-sm text-slate-400">Connected workspaces</div>
                  <div className="mt-2 text-3xl font-semibold">1</div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-sm text-slate-400">Recent failures</div>
                  <div className="mt-2 text-3xl font-semibold">0</div>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400">Use this as an MVP starter, then extend GitHub import, ZIP upload, webhooks, billing, and advanced log streaming.</p>
          </Card>
        </section>

        <section className="mt-20 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <Icon className="h-10 w-10 text-violet-400" />
                <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{feature.text}</p>
              </Card>
            );
          })}
        </section>
      </main>
    </div>
  );
}
