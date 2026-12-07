export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs text-zinc-300">
      {children}
    </span>
  );
}
