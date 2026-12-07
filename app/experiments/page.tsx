import type { Metadata } from "next";

export const metadata: Metadata = { title: "Experiments" };

export default function ExperimentsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Experiments</h1>
      <p className="mt-6 text-muted">Coming soon.</p>
    </div>
  );
}
