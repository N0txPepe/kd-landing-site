import Link from "next/link";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { HomeSections } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <HomeSections />
        <section id="book" className="scroll-mt-24 border-t border-white/10 bg-surface py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold">預約路徑</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight lg:text-4xl">
                留低資料，WhatsApp 對接下一步。
              </h2>
              <p className="mt-4 max-w-md text-muted">
                先講清楚你嘅程度同關注市場。導師按名額安排說明，內容只供教育參考。
              </p>
              <p className="mt-6 text-sm text-muted">公開價目：[待補]</p>
            </div>
            <LeadForm />
          </div>
        </section>
        <footer className="border-t border-white/10 bg-[#070809] py-12">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 text-sm text-muted lg:grid-cols-4 lg:px-8">
            <div>
              <p className="font-display text-2xl text-ink">KD</p>
              <p className="mt-1">The Hills Intelligence System</p>
            </div>
            <nav className="flex flex-col gap-2" aria-label="頁尾導覽">
              <Link href="#problem" className="hover:text-ink">
                痛點
              </Link>
              <Link href="#method" className="hover:text-ink">
                方法
              </Link>
              <Link href="#tools" className="hover:text-ink">
                工具
              </Link>
              <Link href="#book" className="hover:text-ink">
                預約
              </Link>
            </nav>
            <div>
              <p className="font-medium text-ink">聯絡</p>
              <a
                href="https://wa.link/9p7b9x"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-ink hover:text-gold"
              >
                WhatsApp 預約
              </a>
              <p className="mt-2">[電郵待補]</p>
            </div>
            <div>
              <p className="font-medium text-ink">法律</p>
              <Link href="#faq" className="mt-2 block hover:text-ink">
                風險聲明
              </Link>
              <a href="https://thisystem.vercel.app/" className="mt-2 block hover:text-ink">
                英文主站
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}