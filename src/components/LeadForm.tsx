"use client";

import { useState } from "react";
import { WA_LINK } from "@/lib/site";

export function LeadForm() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError(false);

    if (!form.checkValidity()) {
      setStatus("請完成必填欄位，並確認風險聲明。");
      setError(true);
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const message = [
      "KD 教學諮詢",
      "姓名：" + data.get("name"),
      "電話：" + data.get("phone"),
      "經驗：" + data.get("experience"),
      "市場：" + data.get("market"),
      "時段：" + data.get("slot"),
      "職業：" + data.get("occupation"),
      data.get("question") ? "問題：" + data.get("question") : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(message);
    } catch {
      /* clipboard optional */
    }

    setStatus("資料已整理。正在開啟 WhatsApp；如未自動帶上內容，可貼上已複製的資料。");
    window.open(WA_LINK, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      id="lead-form"
      onSubmit={onSubmit}
      noValidate
      className="glass-panel rounded-2xl p-6 lg:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">姓名</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="你的姓名"
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">電話</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            defaultValue="+852"
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">交易經驗</span>
          <select
            name="experience"
            required
            defaultValue=""
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold"
          >
            <option value="" disabled>
              請選擇
            </option>
            <option>未有經驗</option>
            <option>少於 1 年</option>
            <option>1–3 年</option>
            <option>3 年以上</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">關注市場</span>
          <select
            name="market"
            required
            defaultValue=""
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold"
          >
            <option value="" disabled>
              請選擇
            </option>
            <option>黃金 / 外匯</option>
            <option>NAS100 / HK50</option>
            <option>BTC</option>
            <option>宏觀趨勢</option>
            <option>尚未確定</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">方便時段</span>
          <select
            name="slot"
            required
            defaultValue=""
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold"
          >
            <option value="" disabled>
              請選擇
            </option>
            <option>平日日間</option>
            <option>平日晚間</option>
            <option>週末</option>
            <option>盡快安排</option>
            <option>未定，先了解</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">職業</span>
          <input
            name="occupation"
            required
            placeholder="你的職業"
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
          />
        </label>
        <label className="grid gap-1.5 text-sm sm:col-span-2">
          <span className="font-medium">最想先了解的問題（選填）</span>
          <input
            name="question"
            placeholder="例如：新手應先建立哪一套判斷步驟？"
            className="min-h-12 rounded-xl border border-white/15 bg-bg px-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
          />
        </label>
      </div>
      <label className="mt-4 flex min-h-12 gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-1 h-6 w-6 accent-gold" />
        <span>
          我明白本服務屬教育性質，內容不構成投資建議，亦不保證任何回報。我同意以 WhatsApp
          接收後續聯絡。
        </span>
      </label>
      <button
        type="submit"
        className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-gold font-semibold text-bg transition hover:brightness-110"
      >
        提交並開啟 WhatsApp
      </button>
      <p
        role="status"
        className={`mt-3 min-h-[1.25rem] text-sm ${error ? "text-red-300" : "text-emerald-300/90"}`}
      >
        {status}
      </p>
    </form>
  );
}