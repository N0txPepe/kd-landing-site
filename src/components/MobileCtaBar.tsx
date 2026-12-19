import Link from "next/link";

export function MobileCtaBar() {
  return (
    <div className="glass-panel fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <Link
        href="#book"
        className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gold font-semibold text-bg"
      >
        預約一對一諮詢
      </Link>
    </div>
  );
}