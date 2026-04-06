import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Railway Control Panel",
  description: "Deploy bots and apps to Railway from a clean Vercel-hosted dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
