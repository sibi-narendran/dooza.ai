'use client';

import { useState } from 'react';

const TRADES = [
    { id: 'drywall', label: 'Drywall & Framing' },
    { id: 'roofing', label: 'Roofing' },
    { id: 'plastering', label: 'Plastering / Stucco' },
    { id: 'concrete', label: 'Concrete' },
    { id: 'painting', label: 'Painting' },
    { id: 'flooring', label: 'Flooring' },
    { id: 'plumbing', label: 'Plumbing' },
    { id: 'electrical', label: 'Electrical' },
    { id: 'sitework', label: 'Sitework / Earthwork' },
    { id: 'masonry', label: 'Masonry' },
];

const SIZES = [
    { id: 'small', label: '1–5 sheets (Small / 1-tender)', plan: '$249/mo Light Plan', pilot: '$0 first plan (then $99 pilot or $249/mo)' },
    { id: 'medium', label: '6–20 sheets (Medium)', plan: '$299/mo Standard Plan', pilot: '$0 first plan (then $99–$150 pilot or $299/mo)' },
    { id: 'large', label: '21–50 sheets (Large)', plan: '$499/mo Growth Plan', pilot: '$0 first plan (then $150 pilot or $499/mo)' },
    { id: 'multi', label: '50+ sheets (Multi-building)', plan: '$999/mo Pro Plan', pilot: '$0 first plan (custom monthly)' },
];

export default function TakeoffQuoteCalculator({ defaultTrade = 'drywall' }) {
    const [trade, setTrade] = useState(TRADES.some((t) => t.id === defaultTrade) ? defaultTrade : 'drywall');
    const [size, setSize] = useState('small');
    const [rush, setRush] = useState(false);

    const tradeLabel = TRADES.find((t) => t.id === trade)?.label || 'Construction';
    const sizeObj = SIZES.find((s) => s.id === size) || SIZES[0];
    const turnaround = rush ? 'Same-day rush' : '24h standard';
    const smsBody = encodeURIComponent(
        `Hi Dooza, I need a free ${tradeLabel} takeoff (${sizeObj.label}, ${turnaround}).`
    );
    const smsHref = `sms:+18555946841?&body=${smsBody}`;

    return (
        <section id="quote-calculator" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-12">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <div className="rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-xl font-bold text-[#14213D] sm:text-2xl">
                            Instant Takeoff Quote Calculator
                        </h2>
                        <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#0F766E]">
                            First 1-Tender Plan: $0 (No Card)
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-[#4B5567]">
                        Pick your trade and plan size to see your exact turnaround and month-to-month rate.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                        <div>
                            <label htmlFor="calc-trade" className="block text-xs font-semibold uppercase tracking-wide text-[#4B5567]">
                                Trade
                            </label>
                            <select
                                id="calc-trade"
                                value={trade}
                                onChange={(e) => setTrade(e.target.value)}
                                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#14213D] focus:border-[#0F766E] focus:outline-none"
                            >
                                {TRADES.map((t) => (
                                    <option key={t.id} value={t.id}>{t.label}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="calc-size" className="block text-xs font-semibold uppercase tracking-wide text-[#4B5567]">
                                Plan Size
                            </label>
                            <select
                                id="calc-size"
                                value={size}
                                onChange={(e) => setSize(e.target.value)}
                                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#14213D] focus:border-[#0F766E] focus:outline-none"
                            >
                                {SIZES.map((s) => (
                                    <option key={s.id} value={s.id}>{s.label}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <span className="block text-xs font-semibold uppercase tracking-wide text-[#4B5567]">
                                Turnaround
                            </span>
                            <button
                                type="button"
                                onClick={() => setRush(!rush)}
                                className={`mt-1.5 w-full rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                                    rush
                                        ? 'border-[#0F766E] bg-[#ECFDF5] text-[#0F766E]'
                                        : 'border-[#CBD5E1] bg-white text-[#14213D]'
                                }`}
                            >
                                {rush ? '⚡ Same-day rush' : '24h standard'}
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[#14213D] p-5 text-white sm:flex-row sm:items-center">
                        <div>
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#F2B53A]">
                                {tradeLabel} · {turnaround}
                            </div>
                            <div className="mt-1 text-lg font-bold">
                                First Plan: $0 <span className="text-sm font-normal text-slate-300">→ {sizeObj.plan} (no contract)</span>
                            </div>
                            <div className="mt-0.5 text-xs text-slate-300">
                                Includes Excel quantity sheet + marked-up plan PDF. {sizeObj.pilot}.
                            </div>
                        </div>
                        <a
                            href={smsHref}
                            data-offer="takeoff-calc-sms"
                            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#F2B53A] px-5 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#fbbf24]"
                        >
                            Text +1 (855) 594-6841 →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
