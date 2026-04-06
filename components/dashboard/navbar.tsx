import Link from "next/link";
import { Rocket, UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <Rocket className="h-5 w-5 text-violet-400" />
          Railway Control Panel
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChildHref="/login">Login</Button>
          <Button asChildHref="/register"><UserCircle2 className="mr-2 h-4 w-4" />Get Started</Button>
        </div>
      </div>
    </header>
  );
}
