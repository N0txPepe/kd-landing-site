"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  GAMMA_URL,
  MARKETS,
  METRICS,
  RISK_DISCLAIMER,
  WA_LINK,
} from "@/lib/site";

const fillPct = (METRICS.monthlySlots - METRICS.slotsRemaining) / METRICS.monthlySlots;

export function HomeSections() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);

  return (
    <>
      {/* 1 Hero */}
      <section
        id="top"
        ref={heroRef}
        className="relative min-h-[92svh] overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_0%,rgba(228,177,92,0.14),transparent_55%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
          <div>
            <motion.p
              className="text-xs font-semibold tracking-[0.22em] text-gold"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              香港 · 廣東話一對一交易教學
            </motion.p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] text-balance sm:text-5xl lg:text-[3.25rem]">
              <motion.span
                className="block"
                initial={reduce ? false : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
              >
                入場前，
              </motion.span>
              <motion.span
                className="block"
                initial={reduce ? false : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                先有一套方法。
              </motion.span>
            </h1>
            <Reveal>
              <p className="mt-5 max-w-lg text-lg text-muted">
                KD 幫香港學員用廣東話整理圖表、新聞同數據，建立可重複嘅判斷步驟。工具協助整理，落單仍然由你自己決定。
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#book"
                className="flex min-h-12 items-center justify-center rounded-xl bg-gold px-6 font-semibold text-bg shadow-glow transition hover:brightness-110"
              >
                預約一對一諮詢
              </Link>
              <Link href="#spots" className="min-h-12 text-center text-sm underline underline-offset-4 sm:text-left">
                睇課堂現場
              </Link>
            </Reveal>

            <Reveal delay={0.15} className="mt-8 glass-panel rounded-2xl p-4">
              <div className="flex flex-wrap items-end justify-between gap-3 text-sm">
                <p>
                  本月一對一名額尚餘{" "}
                  <strong className="text-gold">{METRICS.slotsRemaining}</strong> / {METRICS.monthlySlots} 位
                </p>
                <span className="text-xs text-muted">名額示意條（非倒數計時）</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold"
                  initial={reduce ? { width: `${fillPct * 100}%` } : { width: 0 }}
                  animate={{ width: `${fillPct * 100}%` }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                />
              </div>
            </Reveal>
          </div>

          <motion.div style={{ y: parallaxY }} className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 shadow-glow">
              <Image
                src="/assets/hk/hero/hero-02.jpg"
                alt="KD 在香港課室講解市場資訊整理"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[42%_18%]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 to-transparent p-4 text-xs text-muted">
                香港線下課堂 · 市場資訊整理示範
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-y border-white/10 bg-surface/60 overflow-hidden">
          <motion.div
            className="flex w-max gap-10 py-3 text-xs tracking-[0.18em] text-muted"
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            {[...MARKETS, ...MARKETS].map((m, i) => (
              <span key={i} className="whitespace-nowrap uppercase">
                {m.label} · {m.sub}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2 Problem */}
      <section id="problem" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">痛點</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold lg:text-4xl">
              冇系統，多數輸喺「亂出手」，唔係資料唔夠。
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              YouTube、群組同訊號可以提供方向，但買之前猶豫、買之後心慌，往往係因為未有固定步驟去核對圖表、新聞同數據。
            </p>
          </Reveal>
          <motion.ul
            className="mt-12 grid gap-4 lg:grid-cols-3"
            initial={reduce ? undefined : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-8%" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12 } },
            }}
          >
            {[
              {
                t: "跟得快，講唔出理由",
                b: "見到訊號就入場，但唔知自己核對咗乜。波動一嚟就心慌。",
              },
              {
                t: "資訊好多，重心好散",
                b: "圖表、新聞、數據各出一張牌，最後變成靠感覺拍板。",
              },
              {
                t: "冇覆盤節奏",
                b: "輸咗先搵原因、贏咗又唔記步驟，下一轉重複同樣錯誤。",
              },
            ].map((item) => (
              <motion.li
                key={item.t}
                variants={
                  reduce
                    ? undefined
                    : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }
                }
              >
                <GlassCard className="h-full transition hover:border-gold/30 hover:shadow-glow">
                  <h3 className="font-semibold text-ink">{item.t}</h3>
                  <p className="mt-2 text-sm text-muted">{item.b}</p>
                </GlassCard>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* 3 Solution */}
      <section id="method" className="scroll-mt-24 border-t border-white/10 bg-surface py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">方法</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold lg:text-4xl">
              一對一課堂，幫你砌返一套可重複嘅整理流程。
            </h2>
            <p className="mt-4 text-muted">
              你可以帶一張圖、一則新聞，或者一個講唔清嘅判斷。KD 用六年市場經驗，配合課堂節奏，令你講得出「見到乜、用咗乜理由、仲要核對乜」。
            </p>
            <p className="mt-4 text-sm text-gold/90">T.H.I.S. AI 同 GAMMA 2 AI 只負責整理資訊，唔係代你落單。</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[2/3] max-w-md overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="/assets/hk/founder-portrait.jpg"
                alt="KD，The Hills 一對一教學導師"
                fill
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-cover object-[center_12%]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 How it works */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">流程</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">四步開始整理你嘅交易判斷</h2>
          </Reveal>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "留低程度", d: "講清楚經驗、市場同時段，方便安排一對一名額。" },
              { n: "02", t: "對準問題", d: "帶你而家最卡嘅圖表或新聞，唔係播一條固定片。" },
              { n: "03", t: "拆步驟", d: "由大趨勢到執行清單，練習講出自己嘅理由。" },
              { n: "04", t: "WhatsApp 跟進", d: "提交資料後開啟 WhatsApp，導師按程度回覆下一步。" },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <GlassCard className="group h-full hover:-translate-y-1 hover:border-gold/40 hover:transition">
                  <motion.span
                    className="font-display text-3xl text-gold"
                    whileHover={reduce ? undefined : { scale: 1.05 }}
                  >
                    {step.n}
                  </motion.span>
                  <h3 className="mt-3 font-semibold">{step.t}</h3>
                  <p className="mt-2 text-sm text-muted">{step.d}</p>
                </GlassCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 Benefits */}
      <section className="border-t border-white/10 bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">你會得到</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold lg:text-4xl">教育性質嘅一對一路徑，唔係訊號群組</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "按程度訂學習路徑，由入門結構到進階拆解",
              "實戰工作坊 / Zoom，對住真實圖表練節奏",
              "市場研究支援：FOMC、BRICS、年尾趨勢等事件整理",
              "長期陪跑：覆盤習慣同波動時要問嘅問題",
              "線下香港課室，現場問答同圖表閱讀",
              "工具示範：T.H.I.S. AI 與 GAMMA 2 AI 介面教學",
            ].map((text, i) => (
              <Reveal key={text} delay={(i % 3) * 0.06}>
                <GlassCard className="text-sm text-muted hover:text-ink">{text}</GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Tools */}
      <section id="tools" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">工具示範</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">T.H.I.S. AI 同 GAMMA 2 AI：整理資訊，唔代替決定</h2>
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <GlassCard className="flex flex-col items-center">
                <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/10 bg-black p-2">
                  <video
                    className="aspect-[9/16] w-full rounded-xl object-contain"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/assets/hk/IMG_3362-poster.jpg"
                  >
                    <source src="/assets/hk/IMG_3362.MP4" type="video/mp4" />
                  </video>
                </div>
                <p className="mt-4 text-sm text-muted">
                  T.H.I.S. AI（The Hills Intelligence System）課堂用嚟睇圖、整理新聞同數據。
                </p>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.1}>
              <GlassCard className="flex flex-col items-center">
                <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/10 bg-black p-2">
                  <Image
                    src="/assets/hk/gamma-2-ai-poster.jpeg"
                    alt="GAMMA 2 AI 介面示範，顯示趨勢與風險欄位"
                    width={941}
                    height={1672}
                    className="aspect-[9/16] w-full rounded-xl object-contain"
                  />
                </div>
                <p className="mt-4 text-sm text-muted">
                  GAMMA 2 AI 教學示範如何閱讀趨勢、訊號同止賺止蝕欄位。並非即時落單指令。
                </p>
                <a
                  href={GAMMA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sm underline underline-offset-4"
                >
                  了解 GAMMA AI
                </a>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7 Spots + classroom */}
      <section id="spots" className="scroll-mt-24 border-t border-white/10 bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">名額與現場</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">每月 {METRICS.monthlySlots} 位一對一，本月尚餘 {METRICS.slotsRemaining} 位</h2>
            <p className="mt-3 text-muted">以下為課堂紀錄相片，並非學員收益證明。{`[學員結果待補]`}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]">
              <Image src="/assets/hk/hero/hero-01.jpg" alt="導師講解市場結構" fill className="object-cover" sizes="66vw" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <Image src="/assets/hk/hero/hero-06-class.jpg" alt="課室交流" fill className="object-cover" sizes="33vw" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10">
              <Image src="/assets/hk/hero/hero-04.jpg" alt="線下講座" fill className="object-cover" sizes="33vw" />
            </div>
          </div>
          <motion.div
            className="mt-10 grid gap-4 sm:grid-cols-4"
            initial={reduce ? undefined : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              { v: METRICS.yearsExperience, l: "年交易經驗" },
              { v: METRICS.monthlySlots, l: "每月一對一名額" },
              { v: METRICS.slotsRemaining, l: "本月尚餘" },
              { v: METRICS.marketCategories, l: "涵蓋市場類別" },
            ].map((m) => (
              <motion.div
                key={m.l}
                variants={reduce ? undefined : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                className="glass-panel rounded-2xl p-5 text-center"
              >
                <p className="font-display text-4xl text-gold">
                  <Counter value={m.v} />
                </p>
                <p className="mt-1 text-sm text-muted">{m.l}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 8 Tutor */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[280px_1fr] lg:items-center lg:px-8">
          <Reveal>
            <div className="relative mx-auto aspect-[2/3] w-full max-w-[280px] overflow-hidden rounded-3xl border border-white/10">
              <Image src="/assets/hk/founder-portrait.jpg" alt="KD 導師" fill className="object-cover" sizes="280px" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">導師</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">KD</h2>
            <p className="mt-4 text-muted">
              六年交易經驗。教學用廣東話，由入門概念拆到進階判斷。重點係建立可重複使用嘅整理方法，唔係叫你跟訊號。
            </p>
            <p className="mt-4 text-sm text-muted">涵蓋：{MARKETS.map((m) => m.label).join("、")}</p>
            <p className="mt-4 text-sm text-gold/90">[學員評語待補]</p>
          </Reveal>
        </div>
      </section>

      {/* 9 Pricing teaser + CTA */}
      <section className="border-t border-white/10 bg-gradient-to-b from-surface to-bg py-16">
        <Reveal className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="font-serif text-2xl font-semibold lg:text-3xl">準備好整理你嘅入場步驟？</h2>
          <p className="mt-3 text-muted">價目：[待補]。先留資料，經 WhatsApp 對接課程安排。</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="#book" className="min-h-12 rounded-xl bg-gold px-8 font-semibold text-bg leading-[3rem]">
              預約一對一諮詢
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 rounded-xl border border-white/20 px-8 leading-[3rem] text-ink"
            >
              直接開啟 WhatsApp
            </a>
          </div>
        </Reveal>
      </section>

      {/* 10 FAQ */}
      <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">常見問題</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">上課前先搞清楚</h2>
          </Reveal>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {[
              {
                q: "T.H.I.S. AI 係咩？",
                a: "The Hills Intelligence System，市場情報同教學輔助系統，協助整理圖表、新聞同數據，並有導師跟進。",
              },
              {
                q: "新手啱唔啱？",
                a: "啱。未有交易經驗會由基礎結構同風險概念開始。",
              },
              {
                q: "GAMMA 2 AI 嘅訊號可唔可以直接跟？",
                a: "唔可以當落單指令。課堂展示只屬教學示範，決定同風險由學員自行承擔。",
              },
              {
                q: "收益有冇保證？",
                a: "冇保證。市場有風險，內容只供教育參考，不構成投資建議。",
              },
            ].map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between pr-8 font-medium marker:content-none">
                  {item.q}
                  <span className="text-gold group-open:hidden">+</span>
                  <span className="hidden text-gold group-open:inline">−</span>
                </summary>
                <p className="pb-2 text-sm text-muted">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-sm leading-relaxed text-muted">{RISK_DISCLAIMER}</p>
        </div>
      </section>
    </>
  );
}