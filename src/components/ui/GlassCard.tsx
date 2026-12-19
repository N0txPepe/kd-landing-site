import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-glass p-6 shadow-glass backdrop-blur-glass ${className}`}
    >
      {children}
    </div>
  );
}