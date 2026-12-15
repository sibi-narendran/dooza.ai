'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const HIDDEN = ['gclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const MAX_BYTES = 25 * 1024 * 1024;

const fireEvent = (name, params) => {
    try {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', name, params || {});
        }
    } catch (_) {}
};

const TRADES = [
    {
        id: 'gyprock',
        label: 'Gyprock & Ceilings',
        apiTrade: 'drywall',
        badge: 'NATSPEC · Metric m² & lm',
        headline: 'Plasterboard, Steel Studs, Acoustic & Rondo Ceilings',
        summary: 'Zero US "drywall" confusion. Every wall type, fire-rated FRL partition, wet-area board, and ceiling grid measured in metric m² and linear metres — ready for EstimateOne or Buildxact.',
        units: ['m² Linings', 'lm Stud/Track', 'lm Cornice', 'each Bulkheads'],
        items: [
            '10mm / 13mm standard, Aquachek wet-area, Soundchek & FRL fire-rated plasterboard (m²)',
            '64mm / 92mm steel stud & track wall framing by height & wall type (lm)',
            'Rondo suspended ceiling grids, furring channels, acoustic tiles & insulation batts (m²)',
            'Shadowline, cornice, control joints, pelmets & bulkheads (lm)',
        ],
        turnaround: '10 Hours Overnight',
        placeholder: 'e.g. Level 2 commercial office fit-out, 13mm FRL partitions + Rondo ceiling grid, EstimateOne close Friday',
    },
    {
        id: 'roofing',
        label: 'Colorbond & Roofing',
        apiTrade: 'roofing',
        badge: 'AS 1562 · Pitch-Adjusted m²',
        headline: 'Colorbond Sheeting, Flashings, Gutters & Sarking',
        summary: 'True pitch-adjusted roof area (never flat-plan guesses), full flashing schedules in linear metres, and waste % matched to your exact supplier sheet lengths.',
        units: ['m² Sheeting', 'lm Flashings', 'lm Gutters', 'each Penetrations'],
        items: [
            'Colorbond Trimdek, Klip-Lok, Custom Orb & wall cladding with pitch factor & waste % (m²)',
            'Ridge capping, valley trays, barge, apron & parapet flashings by girth (lm)',
            'Box gutters, quad/half-round eaves gutters, sumps, rainwater heads & downpipes (lm/each)',
            'Anticon blanket, sarking, safety mesh, skylights, whirlybirds & roof penetrations',
        ],
        turnaround: '10 Hours Overnight',
        placeholder: 'e.g. Industrial warehouse re-roof, Colorbond Klip-Lok 700 + box gutters + Anticon blanket',
    },
    {
        id: 'concreting',
        label: 'Concreting & Formwork',
        apiTrade: 'other',
        badge: 'AS 3600 · Metric m³ & Tonnes',
        headline: 'Slabs, Footings, Edge Formwork & Rio Mesh / Bar',
        summary: 'Clean cubic metre pours split by MPa grade, linear metre edge boards, and full SL82/SL92 mesh sheets + N12/N16 bar tonnage with lap allowances.',
        units: ['m³ Concrete', 'm² Formwork', 'Sheets Mesh', 'kg / t Rio Bar'],
        items: [
            'Slab-on-ground, suspended slabs, thickenings, strip & pad footings by MPa strength (m³)',
            'Edge formwork, step-downs, rebated edges, plinths & hob formwork (m² / lm)',
            'SL72 / SL82 / SL92 / SL102 trench & square mesh sheets with lap & waste allowance',
            'N12 / N16 / N20 deformed bar schedules, ligatures, waffle pods, vapor barrier & joints',
        ],
        turnaround: '10 Hours Overnight',
        placeholder: 'e.g. 2,400 m² tilt-panel slab, 32MPa, SL92 top/bottom mesh, edge thickening + saw cuts',
    },
    {
        id: 'electrical',
        label: 'Electrical & Comms',
        apiTrade: 'other',
        badge: 'AS/NZS 3000 · Point & Run Counts',
        headline: 'Luminaires, GPOs, Switchboards & Cable Tray Runs',
        summary: 'Every light fitting, double GPO, data outlet, exit sign, and sub-main run colour-coded by circuit type so your estimators can check every floor in 2 minutes.',
        units: ['each Fixtures', 'lm Cable Tray', 'lm Conduit', 'each Boards'],
        items: [
            'LED troffers, downlights, high-bays, emergency & exit luminaires by legend code (each)',
            'Single/double GPOs, weatherproof outlets, switches, dimmers & motion sensors (each)',
            'Main switchboards, distribution boards, metering & mechanical power isolators (each)',
            'Cable tray, ladder, catenary, underground conduit runs & Cat6A data outlets (lm/each)',
        ],
        turnaround: '10 Hours Overnight',
        placeholder: 'e.g. Medical centre tenancy fit-out, full lighting/power/data legend + DB schedule',
    },
    {
        id: 'painting',
        label: 'Painting & Flooring',
        apiTrade: 'other',
        badge: 'NATSPEC · Net Wall & Floor m²',
        headline: 'Net Paintable Surfaces, Commercial Vinyl, Carpet & Epoxy',
        summary: 'Opening deductions handled properly, ceiling heights verified from elevations, and roll-width waste calculated for commercial vinyl, carpet tiles, and epoxy coatings.',
        units: ['m² Walls', 'm² Flooring', 'lm Skirting', 'each Doors/Frames'],
        items: [
            'Internal/external wall & ceiling paint areas with window/door deductions & coat specs (m²)',
            'Doors, frames, reveals, balustrades, structural steel & feature trims (each / lm)',
            'Commercial sheet vinyl, coved skirting, carpet tiles, hybrid planks & epoxy (m² / lm)',
            'Floor prep, grinding, self-levelling compound, tactiles & stair nosings',
        ],
        turnaround: '10 Hours Overnight',
        placeholder: 'e.g. Aged care wing repaint + 1,100 m² commercial vinyl with coved skirting',
    },
    {
        id: 'fitout',
        label: 'Commercial Fit-Out',
        apiTrade: 'other',
        badge: 'ANZSMM · Full Trade Packages',
        headline: 'Glazed Partitions, Doors, Hardware & Joinery Schedules',
        summary: 'Built for D&C and commercial fit-out contractors pricing tight head-contractor deadlines on EstimateOne — complete trade-by-trade Excel tabs.',
        units: ['lm Partitions', 'each Doors', 'm² Finishes', 'each Joinery'],
        items: [
            'Aluminium glazed shopfronts, acoustic double-glazed partitions & sliding tracks (lm / m²)',
            'Full door & hardware schedules matched to architectural door tags (each)',
            'Reception counters, tea-prep joinery, lockers, stone benchtops & splashbacks',
            'Make-good demolition zones, ceilings, flooring & painting split by tenancy/level',
        ],
        turnaround: '10 Hours Overnight',
        placeholder: 'e.g. 650 m² CBD office fit-out, glazed partitions, doors/hardware + joinery package',
    },
];

const COMPARE = [
    { label: 'In-House AU Estimator', sub: 'AUD $90k–$130k/yr + 11.5% super + software seats', price: 'AUD $9,200/mo', pct: '100%', tone: 'bg-slate-300' },
    { label: 'Ad-Hoc AU Estimating Bureaus (10 jobs)', sub: 'AUD $195–$400/job · 48–72h wait · rotating juniors', price: 'AUD $3,000/mo', pct: '36%', tone: 'bg-slate-400' },
    { label: 'Typical Estimating Retainers', sub: '10–15 jobs/mo · lock-in contracts · upfront deposit', price: 'AUD $1,500–$3,000/mo', pct: '26%', tone: 'bg-slate-500' },
    {
        label: 'Dooza Dedicated AU Trade Desk',
        sub: '1 dedicated human estimator · up to 10 jobs · 10h turnaround · $100 accuracy penalty',
        price: 'AUD $499/mo',
        pct: '8%',
        tone: 'bg-emerald-500',
        highlight: true,
    },
];

const SAMPLES = {
    roof: {
        title: 'WA Commercial Roofing & Cladding Markup',
        subtitle: 'Colorbond roof sheeting (m²), ridge/valley/barge flashings (lm) & box gutters — colour-keyed 1:1 to Excel',
        img: '/takeoff-au/plan-roof-markup.png',
        metrics: [
            { k: 'Sheet Area', v: '1,482 m²' },
            { k: 'Flashings', v: '318 lm' },
            { k: 'Audit Time', v: '2 mins' },
        ],
    },
    steel: {
        title: 'WA Structural Steel & Framing Markup',
        subtitle: 'Columns, rafters, purlins & bracing colour-coded by section size — ready for EstimateOne pricing',
        img: '/takeoff-au/plan-steel-markup.png',
        metrics: [
            { k: 'Members', v: '146 items' },
            { k: 'Standard', v: 'NATSPEC' },
            { k: 'Format', v: '.xlsx + PDF' },
        ],
    },
};

export default function AuTakeoffClient({ displayClass, monoClass, faqs }) {
    const [activeTradeId, setActiveTradeId] = useState('gyprock');
    const [activeSample, setActiveSample] = useState('roof');
    const [zoomOpen, setZoomOpen] = useState(false);

    // Form state
    const [formTrade, setFormTrade] = useState('gyprock');
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const hiddenRef = useRef({});
    const startedRef = useRef(false);

    const activeTrade = TRADES.find((t) => t.id === activeTradeId) || TRADES[0];
    const formTradeObj = TRADES.find((t) => t.id === formTrade) || TRADES[0];
    const sample = SAMPLES[activeSample];

    const mailHref = `mailto:odysseus@dooza.org?subject=${encodeURIComponent(`Free First AU Takeoff (${activeTrade.label}) — 10h Turnaround`)}`;
    const smsHref = `sms:+18555946841?&body=${encodeURIComponent(`Hi Dooza AU Desk, I want to claim my $0 upfront first ${activeTrade.label} takeoff (10h turnaround, Jan 11 billing).`)}`;

    useEffect(() => {
        try {
            const q = new URLSearchParams(window.location.search);
            HIDDEN.forEach((k) => {
                const v = q.get(k);
                if (v) hiddenRef.current[k] = v;
            });
            const tradeParam = (q.get('trade') || '').toLowerCase();
            if (TRADES.some((t) => t.id === tradeParam)) {
                setActiveTradeId(tradeParam);
                setFormTrade(tradeParam);
            }
        } catch (_) {}
    }, []);

    const jumpToClaim = (tradeId) => {
        if (tradeId) setFormTrade(tradeId);
        const el = document.getElementById('claim-desk');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleFilePick = (f) => {
        if (!f) return;
        if (f.size > MAX_BYTES) {
            setError('File is over 25 MB. Paste your EstimateOne, Dropbox, or Google Drive link below instead.');
            return;
        }
        setError('');
        setFile(f);
        if (!startedRef.current) {
            startedRef.current = true;
            fireEvent('takeoff_form_start', { trade: formTrade, market: 'AU' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        setError('');
        const fd = new FormData(e.currentTarget);
        if (file) fd.set('file', file);
        const rawMsg = String(fd.get('message') || '').trim();
        fd.set('trade', formTradeObj.apiTrade);
        fd.set('message', `[AU Trade: ${formTradeObj.label}] [Pre-Dec 23 Intake / Jan 11 Billing] ${rawMsg}`.trim());
        fd.set('page', typeof window !== 'undefined' ? window.location.pathname : '/takeoff/au');
        HIDDEN.forEach((k) => {
            if (hiddenRef.current[k]) fd.set(k, hiddenRef.current[k]);
        });
        try {
            const res = await fetch('/api/takeoff-lead', { method: 'POST', body: fd });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.ok) {
                throw new Error(data.error || 'Could not submit right now. Please email odysseus@dooza.org directly.');
            }
            fireEvent('takeoff_form_submit', { trade: formTradeObj.label, market: 'AU' });
            fireEvent('conversion', { send_to: 'AW-10872232955' });
            setStatus('done');
        } catch (err) {
            setError(err.message);
            setStatus('idle');
        }
    };

    return (
        <>
            {/* Pre-Dec 23 Scarcity & Holiday Shutdown Announcement Bar */}
            <div className="border-b border-amber-500/30 bg-[#111927] text-center text-[12px] font-medium text-slate-200 sm:text-[13px]">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2">
                    <span className={`inline-flex items-center gap-1.5 rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F59E0B] ${monoClass}`}>
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F59E0B]" />
                        Closes Dec 23
                    </span>
                    <span>
                        <strong className="text-white">Christmas Shutdown Intake:</strong> Only <strong className="text-[#F59E0B]">12 AU trade desk spots</strong> before shutdown — lock in now, <strong className="text-emerald-400">billing starts Jan 11</strong>.
                    </span>
                </div>
            </div>

            {/* Sticky Top Nav */}
            <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080D17]/95 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <Link href="/takeoff/au" className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F59E0B] text-[#080D17]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                                <path d="M3 21h18M4 17l8-13 8 13M12 10v7" />
                            </svg>
                        </span>
                        <span className={`text-xl font-extrabold uppercase tracking-wide text-white ${displayClass}`}>
                            DOOZA <span className="text-[#F59E0B]">AU ESTIMATING DESK</span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-6 text-[13px] font-medium text-slate-300 lg:flex">
                        <a href="#trades" className="transition hover:text-white">Trades</a>
                        <a href="#proof" className="transition hover:text-white">Live WA Sample</a>
                        <a href="#dedicated-estimator" className="transition hover:text-white">Your Estimator</a>
                        <a href="#pricing" className="transition hover:text-white">AUD $499/mo</a>
                        <a href="#guarantee" className="text-emerald-400 transition hover:text-emerald-300">$100 Penalty Guarantee</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => jumpToClaim(activeTradeId)}
                            className="cursor-pointer rounded-lg bg-[#F59E0B] px-4 py-2 text-[13px] font-bold text-[#080D17] shadow-lg shadow-amber-500/20 transition hover:bg-[#FBBF24] sm:text-[14px]"
                        >
                            1st Takeoff Free ($0)
                        </button>
                    </div>
                </div>
            </header>

            {/* HERO: Architectural Blueprint Dark Canvas */}
            <section
                className="relative overflow-hidden border-b border-slate-800 bg-[#080D17] text-white"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 78% 18%, rgba(245, 158, 11, 0.12), transparent 42%), radial-gradient(circle at 18% 82%, rgba(16, 185, 129, 0.09), transparent 40%), linear-gradient(to right, rgba(148,163,184,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.055) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 100% 100%, 40px 40px, 40px 40px',
                }}
            >
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                        {/* Hero Left */}
                        <div className="lg:col-span-6">
                            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-[12px] font-semibold text-emerald-300">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                Dedicated Australian Trade Estimating Desk · NSW · VIC · QLD · WA · SA
                            </div>

                            <h1 className={`mt-5 text-[42px] font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-[54px] lg:text-[60px] ${displayClass}`}>
                                Go On Your Christmas Break.{' '}
                                <span className="text-[#F59E0B]">We&apos;ll Measure Your Jan Tenders.</span>
                            </h1>

                            <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-slate-300 sm:text-[18px]">
                                Walk back onto site in January with a full order book — not a backlog of unpriced EstimateOne plans. Inspect your finished <strong className="text-white">colour-coded PDF + editable metric Excel BoQ</strong> in <strong className="text-white">10 hours</strong> before you ever pay a dollar.
                            </p>

                            {/* High-Trust Proof Strip */}
                            <div className="mt-6 grid gap-3 sm:grid-cols-3">
                                <div className="rounded-xl border border-slate-700/80 bg-[#0E1626]/90 p-3.5">
                                    <p className={`text-[11px] font-bold uppercase tracking-wider text-[#F59E0B] ${monoClass}`}>01 · $0 UPFRONT</p>
                                    <p className="mt-1 text-[13px] font-semibold text-white">1st Live Takeoff Free</p>
                                    <p className="mt-0.5 text-[12px] text-slate-400">Any live tender. No deposit.</p>
                                </div>
                                <div className="rounded-xl border border-slate-700/80 bg-[#0E1626]/90 p-3.5">
                                    <p className={`text-[11px] font-bold uppercase tracking-wider text-emerald-400 ${monoClass}`}>02 · 1-ON-1 HUMAN</p>
                                    <p className="mt-1 text-[13px] font-semibold text-white">Dedicated Estimator</p>
                                    <p className="mt-0.5 text-[12px] text-slate-400">Learns your waste &amp; rates.</p>
                                </div>
                                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3.5">
                                    <p className={`text-[11px] font-bold uppercase tracking-wider text-emerald-300 ${monoClass}`}>03 · IRONCLAD</p>
                                    <p className="mt-1 text-[13px] font-semibold text-white">Refund + $100 Penalty</p>
                                    <p className="mt-0.5 text-[12px] text-emerald-200/80">If we make a mistake.</p>
                                </div>
                            </div>

                            {/* CTA Row */}
                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => jumpToClaim(activeTradeId)}
                                    className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-[15px] font-extrabold text-[#080D17] shadow-xl shadow-amber-500/20 transition hover:bg-[#FBBF24]"
                                >
                                    1st Job On Us — Upload Plan ($0)
                                    <span aria-hidden="true">→</span>
                                </button>
                                <a
                                    href={mailHref}
                                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-500 bg-slate-900/80 px-5 py-3.5 text-[14px] font-bold text-white transition hover:border-[#F59E0B] hover:text-[#F59E0B]"
                                >
                                    ✉ Email odysseus@dooza.org
                                </a>
                                <a
                                    href="tel:+18555946841"
                                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-950/40 px-5 py-3.5 text-[14px] font-bold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-900/50"
                                >
                                    ☎ Call +1 (855) 594-6841
                                </a>
                            </div>

                            {/* 24/7 Team Availability Strip */}
                            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-slate-700/80 bg-[#0E1626]/90 px-4 py-3 text-[13px] text-slate-200">
                                <span className="inline-flex items-center gap-2 font-bold text-emerald-400">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                                    Team Available 24/7
                                </span>
                                <span className="text-slate-300">
                                    Call, text, or email anytime to talk through your trade specialty — first takeoff is completely on us.
                                </span>
                                <a href={smsHref} className="font-bold text-[#F59E0B] underline underline-offset-4 hover:text-[#FBBF24]">
                                    Text Plans →
                                </a>
                            </div>
                        </div>

                        {/* Hero Right: Cinema-Framed Video + Key Telemetry */}
                        <aside className="lg:col-span-6">
                            <div className="overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0B1220] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]">
                                <div className="flex items-center justify-between border-b border-slate-800 bg-[#0E1626] px-4 py-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                                        <span className={`text-[12px] font-bold uppercase tracking-wider text-white ${monoClass}`}>
                                            DOOZA GAME DAY · AU ESTIMATING DESK
                                        </span>
                                    </div>
                                    <span className={`rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-[#F59E0B] ${monoClass}`}>
                                        10H TURNAROUND
                                    </span>
                                </div>

                                <div className="relative bg-black">
                                    <video
                                        controls
                                        playsInline
                                        preload="metadata"
                                        className="aspect-video w-full bg-black"
                                        src="/videos/dooza-game-day.mp4"
                                    >
                                        Your browser does not support HTML5 video.
                                    </video>
                                </div>

                                <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 bg-[#0A111F] text-center">
                                    <div className="px-3 py-3.5">
                                        <p className={`text-[22px] font-extrabold text-white sm:text-2xl ${displayClass}`}>10 HOURS</p>
                                        <p className={`text-[10px] uppercase tracking-wider text-slate-400 ${monoClass}`}>Overnight Delivery</p>
                                    </div>
                                    <div className="px-3 py-3.5">
                                        <p className={`text-[22px] font-extrabold text-emerald-400 sm:text-2xl ${displayClass}`}>AUD $499/MO</p>
                                        <p className={`text-[10px] uppercase tracking-wider text-slate-400 ${monoClass}`}>10 Jobs · Bill Jan 11</p>
                                    </div>
                                    <div className="px-3 py-3.5">
                                        <p className={`text-[22px] font-extrabold text-[#F59E0B] sm:text-2xl ${displayClass}`}>+$100 PENALTY</p>
                                        <p className={`text-[10px] uppercase tracking-wider text-slate-400 ${monoClass}`}>If We Make a Mistake</p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* Software & Standards Bar */}
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
                    <span className={`text-[11px] font-bold uppercase tracking-widest text-slate-400 ${monoClass}`}>
                        Drop Straight Into Your Stack:
                    </span>
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] font-bold text-slate-800">
                        <span>EstimateOne</span>
                        <span>Buildxact</span>
                        <span>CostX</span>
                        <span>PlanSwift</span>
                        <span>Editable Excel (.xlsx)</span>
                        <span className={`rounded-md bg-emerald-50 px-2.5 py-1 text-[12px] font-bold text-emerald-800 ${monoClass}`}>
                            NATSPEC · ANZSMM · METRIC
                        </span>
                    </div>
                </div>
            </section>

            {/* SECTION 1: INTERACTIVE TRADE-SPECIFIC DESK */}
            <section id="trades" className="border-b border-slate-200 bg-[#F8F9FA] py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="max-w-3xl">
                        <p className={`text-[12px] font-bold uppercase tracking-widest text-emerald-700 ${monoClass}`}>
                            01 · Trade-Native Australian Fluency
                        </p>
                        <h2 className={`mt-2 text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#080D17] sm:text-5xl ${displayClass}`}>
                            Pick Your Trade. See Exactly What Your Estimator Measures.
                        </h2>
                        <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
                            No US imperial units, no generic templates, and no guessing your labour rates. Select your trade below to see the exact metric quantities we deliver in 10 hours.
                        </p>
                    </div>

                    {/* Trade Tabs */}
                    <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Australian construction trades">
                        {TRADES.map((t) => {
                            const selected = t.id === activeTradeId;
                            return (
                                <button
                                    key={t.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => {
                                        setActiveTradeId(t.id);
                                        setFormTrade(t.id);
                                    }}
                                    className={`cursor-pointer rounded-xl px-4 py-2.5 text-[14px] font-bold transition ${
                                        selected
                                            ? 'bg-[#080D17] text-[#F59E0B] shadow-md ring-1 ring-[#080D17]'
                                            : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-500 hover:text-[#080D17]'
                                    }`}
                                >
                                    {t.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Trade Blueprint Card */}
                    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="grid lg:grid-cols-12">
                            <div className="border-b border-slate-200 p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <span className={`rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-700 ${monoClass}`}>
                                        {activeTrade.badge}
                                    </span>
                                    <span className={`rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 ${monoClass}`}>
                                        {activeTrade.turnaround}
                                    </span>
                                </div>

                                <h3 className={`mt-4 text-2xl font-extrabold uppercase tracking-tight text-[#080D17] sm:text-3xl ${displayClass}`}>
                                    {activeTrade.headline}
                                </h3>
                                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{activeTrade.summary}</p>

                                <ul className="mt-6 space-y-3">
                                    {activeTrade.items.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-[15px] text-slate-800">
                                            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[12px] font-bold text-emerald-700">
                                                ✓
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-col justify-between bg-[#0B1220] p-6 text-white sm:p-8 lg:col-span-5">
                                <div>
                                    <p className={`text-[11px] font-bold uppercase tracking-widest text-[#F59E0B] ${monoClass}`}>
                                        Metric Output Units
                                    </p>
                                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                                        {activeTrade.units.map((u) => (
                                            <div key={u} className={`rounded-lg border border-slate-700/80 bg-[#111C30] px-3 py-2.5 text-[13px] font-semibold text-slate-100 ${monoClass}`}>
                                                {u}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 rounded-xl border border-slate-700/80 bg-[#111C30]/80 p-4">
                                        <p className="text-[13px] font-bold text-white">You Keep 100% Control of Your Margins</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-300">
                                            Every Excel BoQ arrives with clean raw quantities and blank rate columns — or, once you trust your dedicated estimator, they can pre-fill your own saved supplier &amp; labour rates.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <button
                                        type="button"
                                        onClick={() => jumpToClaim(activeTrade.id)}
                                        className="w-full cursor-pointer rounded-xl bg-[#F59E0B] px-5 py-3.5 text-[15px] font-bold text-[#080D17] transition hover:bg-[#FBBF24]"
                                    >
                                        Get 1st {activeTrade.label} Takeoff Free ($0) →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: LIVE WA PROOF — ZOOMABLE MARKED-UP PDF + 1-CLICK METRIC EXCEL */}
            <section id="proof" className="border-b border-slate-200 bg-white py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className={`text-[12px] font-bold uppercase tracking-widest text-emerald-700 ${monoClass}`}>
                                02 · Proof Before You Pay
                            </p>
                            <h2 className={`mt-2 text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#080D17] sm:text-5xl ${displayClass}`}>
                                2-Minute Visual Audit Trail. Inspect a Real WA Takeoff Right Now.
                            </h2>
                            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
                                Every line item in your editable Excel BoQ maps 1:1 to a colour-coded highlight on the architectural drawing — so you verify every square metre in 2 minutes instead of 3 hours.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href="/takeoff-au/AU_Metric_BoQ_Sample_WA-10-2026.xlsx"
                                download
                                className="inline-flex items-center gap-2 rounded-xl bg-[#080D17] px-4 py-3 text-[14px] font-bold text-white transition hover:bg-slate-800"
                            >
                                <span>↓ Download Sample Excel BoQ (.xlsx)</span>
                            </a>
                            <a
                                href="/takeoff-au/AU_MarkedUp_Takeoff_Sample_WA-10-2026.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-[14px] font-bold text-[#080D17] transition hover:border-slate-500"
                            >
                                <span>↗ Open Full Marked-Up PDF</span>
                            </a>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-6 lg:grid-cols-12">
                        {/* Left: Interactive Zoomable Plan Viewer */}
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220] shadow-lg lg:col-span-8">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setActiveSample('roof')}
                                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-[13px] font-bold transition ${
                                            activeSample === 'roof' ? 'bg-[#F59E0B] text-[#080D17]' : 'bg-slate-800 text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        WA Roofing Markup
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveSample('steel')}
                                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-[13px] font-bold transition ${
                                            activeSample === 'steel' ? 'bg-[#F59E0B] text-[#080D17]' : 'bg-slate-800 text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        WA Steel Markup
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setZoomOpen(true)}
                                    className={`cursor-pointer rounded-lg border border-slate-600 px-3 py-1.5 text-[12px] font-semibold text-slate-200 hover:border-white hover:text-white ${monoClass}`}
                                >
                                    ⤢ Click to Zoom Full Screen
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => setZoomOpen(true)}
                                className="group relative block w-full cursor-zoom-in overflow-hidden bg-slate-950"
                            >
                                <img
                                    src={sample.img}
                                    alt={sample.title}
                                    className="h-[320px] w-full object-contain transition duration-300 group-hover:scale-[1.02] sm:h-[420px]"
                                />
                            </button>

                            <div className="border-t border-slate-800 bg-[#0E1626] px-5 py-3.5 text-left">
                                <p className="text-[14px] font-bold text-white">{sample.title}</p>
                                <p className="mt-0.5 text-[13px] text-slate-400">{sample.subtitle}</p>
                            </div>
                        </div>

                        {/* Right: What Comes In Every 10-Hour Package */}
                        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 lg:col-span-4">
                            <div>
                                <p className={`text-[11px] font-bold uppercase tracking-widest text-emerald-700 ${monoClass}`}>
                                    Included In Every Takeoff
                                </p>
                                <h3 className={`mt-2 text-2xl font-extrabold uppercase tracking-tight text-[#080D17] ${displayClass}`}>
                                    3 Files Back In 10 Hours
                                </h3>

                                <div className="mt-5 space-y-4">
                                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#080D17]">1. Editable Metric Excel BoQ (.xlsx)</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Clean m², lm, m³, and fixture counts with formulas unlocked and ready to paste into EstimateOne, Buildxact, or your own quote template.
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#080D17]">2. Colour-Coded Marked-Up PDF</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Every wall, roof plane, slab, or fixture highlighted on the drawing so you visually spot-check accuracy in 2 minutes flat.
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#080D17]">3. 1-Page RFI &amp; Missing-Details Flag</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            We flag missing specs, scale conflicts, and NATSPEC grey areas before you submit — protecting your margin from surprise variations.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
                                {sample.metrics.map((m) => (
                                    <div key={m.k} className="rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
                                        <p className={`text-[14px] font-bold text-[#080D17] ${monoClass}`}>{m.v}</p>
                                        <p className="text-[11px] text-slate-500">{m.k}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: YOUR DEDICATED HUMAN ESTIMATOR + CHRISTMAS SHUTDOWN PLAYBOOK */}
            <section id="dedicated-estimator" className="border-b border-slate-200 bg-[#F8F9FA] py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-6">
                            <p className={`text-[12px] font-bold uppercase tracking-widest text-emerald-700 ${monoClass}`}>
                                03 · Not an AI App. Not a Rotating Pool.
                            </p>
                            <h2 className={`mt-2 text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#080D17] sm:text-5xl ${displayClass}`}>
                                One Dedicated Human Estimator Assigned Strictly To Your Company.
                            </h2>
                            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
                                Most estimating bureaus hand your drawings to whoever is free that day — so you re-explain your waste factors and exclusions on every single tender. We assign <strong className="text-[#080D17]">one named human estimator</strong> to your business who learns how you price and builds an estimating playbook exclusively for you.
                            </p>

                            <div className="mt-6 space-y-4">
                                <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
                                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#080D17] text-[14px] font-bold text-[#F59E0B] ${monoClass}`}>01</span>
                                    <div>
                                        <h3 className="text-[15px] font-bold text-[#080D17]">Calls You Within &lt;10 Mins (AEST) To Confirm Scope</h3>
                                        <p className="mt-1 text-[14px] text-slate-600">
                                            Before measuring a single line, your estimator confirms your exact trade package, exclusions, waste %, and preferred Excel / EstimateOne layout.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
                                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#080D17] text-[14px] font-bold text-[#F59E0B] ${monoClass}`}>02</span>
                                    <div>
                                        <h3 className="text-[15px] font-bold text-[#080D17]">Remembers Your Rates &amp; Pricing Rules Over Time</h3>
                                        <p className="mt-1 text-[14px] text-slate-600">
                                            Start with <strong className="text-[#080D17]">quantities only</strong> (your rates stay 100% private). Once you trust your estimator, share your labour rates, supplier codes, and margins — they&apos;ll remember them and pre-price future jobs for you too.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4 rounded-xl border border-amber-300 bg-amber-50/70 p-4">
                                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B] text-[14px] font-bold text-[#080D17] ${monoClass}`}>03</span>
                                    <div>
                                        <h3 className="text-[15px] font-bold text-[#080D17]">You Take Christmas Off — We Work Through Shutdown</h3>
                                        <p className="mt-1 text-[14px] text-slate-700">
                                            Forward your January EstimateOne tenders before <strong className="text-[#080D17]">Dec 23</strong>. Enjoy Christmas with family while your estimator measures your queue — so you start Jan 11 with quotes ready to fire and orders lined up.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: The Ironclad Accuracy Penalty Guarantee Card */}
                        <div id="guarantee" className="lg:col-span-6">
                            <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-[#080D17] p-7 text-white shadow-2xl sm:p-10">
                                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#F59E0B]">
                                    Ironclad Accuracy Guarantee
                                </div>

                                <h3 className={`mt-5 text-3xl font-extrabold uppercase leading-[1.03] tracking-tight text-white sm:text-4xl ${displayClass}`}>
                                    If We Make a Measurement Mistake, We Refund Your Money{' '}
                                    <span className="text-[#F59E0B]">+ Pay You AUD $100 In Penalty.</span>
                                </h3>

                                <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                                    Other estimating services hide behind fine-print disclaimers because they rush unverified plans out the door. We put cash on the line: if you catch a missed measurement or scale error on any takeoff we deliver, we refund that job AND pay you <strong className="text-white">AUD $100 cash penalty</strong> — no arguments, no excuses.
                                </p>

                                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-slate-700/80 bg-[#0F172A] p-4">
                                        <p className={`text-2xl font-extrabold text-emerald-400 ${displayClass}`}>$0 UPFRONT</p>
                                        <p className="mt-1 text-[13px] text-slate-300">Test us on a real live tender first. Zero card, zero deposit.</p>
                                    </div>
                                    <div className="rounded-xl border border-slate-700/80 bg-[#0F172A] p-4">
                                        <p className={`text-2xl font-extrabold text-[#F59E0B] ${displayClass}`}>REFUND + $100</p>
                                        <p className="mt-1 text-[13px] text-slate-300">Paid straight to you if we miss a measurement on your plans.</p>
                                    </div>
                                </div>

                                <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-[13px] text-emerald-200">
                                    <strong className="text-white">Pre-Dec 23 Intake Rule:</strong> Because every company gets a dedicated human estimator, we cap intake at <strong className="text-white">12 new AU trade businesses</strong> before Dec 23. Lock your spot this week — paid billing doesn&apos;t start until <strong className="text-white">January 11</strong>.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: PRICE ANCHOR COMPARISON */}
            <section id="pricing" className="border-b border-slate-200 bg-white py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className={`text-[12px] font-bold uppercase tracking-widest text-emerald-700 ${monoClass}`}>
                                04 · 70%–83% Lower Than AU Bureaus
                            </p>
                            <h2 className={`mt-2 text-3xl font-extrabold uppercase tracking-tight text-[#080D17] sm:text-5xl ${displayClass}`}>
                                Monthly Cost For 10 Trade Takeoffs (AUD)
                            </h2>
                        </div>
                        <span className={`rounded-lg bg-emerald-50 px-3.5 py-2 text-[13px] font-bold text-emerald-800 ring-1 ring-emerald-200 ${monoClass}`}>
                            CLOSE BEFORE DEC 23 · BILLING STARTS JAN 11
                        </span>
                    </div>

                    <div className="mt-8 space-y-4">
                        {COMPARE.map((row) => (
                            <div
                                key={row.label}
                                className={`rounded-2xl border p-5 transition ${
                                    row.highlight
                                        ? 'border-emerald-500 bg-emerald-50/40 shadow-md ring-1 ring-emerald-500/20'
                                        : 'border-slate-200 bg-white'
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <p className={`text-[17px] font-bold ${row.highlight ? 'text-emerald-950' : 'text-[#080D17]'}`}>
                                            {row.label}
                                        </p>
                                        <p className="text-[13px] text-slate-600">{row.sub}</p>
                                    </div>
                                    <p className={`text-2xl font-extrabold sm:text-3xl ${row.highlight ? 'text-emerald-700' : 'text-slate-700'} ${displayClass}`}>
                                        {row.price}
                                    </p>
                                </div>
                                <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                    <div className={`h-full rounded-full ${row.tone}`} style={{ width: row.pct }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 5: INTERACTIVE PLAN UPLOAD & FREE FIRST TAKEOFF FORM */}
            <section id="claim-desk" className="border-b border-slate-800 bg-[#080D17] py-16 text-white sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                        {/* Left pitch */}
                        <div className="lg:col-span-5">
                            <p className={`text-[12px] font-bold uppercase tracking-widest text-[#F59E0B] ${monoClass}`}>
                                05 · Claim Your Pre-Dec 23 Spot
                            </p>
                            <h2 className={`mt-2 text-3xl font-extrabold uppercase leading-[1.03] tracking-tight text-white sm:text-5xl ${displayClass}`}>
                                Send Your 1st Plan Free. Inspect It In 10 Hours.
                            </h2>
                            <p className="mt-4 text-[16px] leading-relaxed text-slate-300">
                                Upload any live Australian tender PDF or paste your EstimateOne / Dropbox link. Your dedicated estimator calls within <strong className="text-white">&lt;10 minutes (AEST)</strong> to confirm scope, then delivers your marked-up PDF + editable Excel BoQ in <strong className="text-white">10 hours</strong>.
                            </p>

                            <ul className="mt-6 space-y-3 text-[15px] text-slate-200">
                                <li className="flex items-start gap-2.5">
                                    <span className="mt-0.5 font-bold text-emerald-400">✓</span>
                                    <span><strong className="text-white">$0 upfront</strong> — no credit card, no deposit</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <span className="mt-0.5 font-bold text-emerald-400">✓</span>
                                    <span><strong className="text-white">10-hour delivery</strong> — colour-coded PDF + metric Excel</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <span className="mt-0.5 font-bold text-emerald-400">✓</span>
                                    <span><strong className="text-white">Lock in before Dec 23</strong> — paid AUD $499/mo billing starts Jan 11</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <span className="mt-0.5 font-bold text-emerald-400">✓</span>
                                    <span><strong className="text-white">Refund + AUD $100 penalty</strong> if we make a mistake</span>
                                </li>
                            </ul>

                            <div className="mt-8 rounded-2xl border border-slate-700/80 bg-[#0E1626] p-5">
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                                    <p className={`text-[11px] font-bold uppercase tracking-widest text-emerald-400 ${monoClass}`}>
                                        Team Available 24/7 — Talk About Your Specialty
                                    </p>
                                </div>
                                <p className="mt-2 text-[13px] text-slate-300">
                                    Speak directly with our estimating desk anytime — hand over your plans and get your first takeoff done on us.
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2.5">
                                    <a
                                        href={mailHref}
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-[13px] font-bold text-[#080D17] transition hover:bg-[#FBBF24]"
                                    >
                                        ✉ Email odysseus@dooza.org
                                    </a>
                                    <a
                                        href="tel:+18555946841"
                                        className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-950/50 px-4 py-2.5 text-[13px] font-bold text-emerald-300 transition hover:border-emerald-400"
                                    >
                                        ☎ Call +1 (855) 594-6841
                                    </a>
                                    <a
                                        href={smsHref}
                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-[13px] font-bold text-white transition hover:border-white"
                                    >
                                        💬 Text +1 (855) 594-6841
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right form */}
                        <div className="lg:col-span-7">
                            {status === 'done' ? (
                                <div className="rounded-2xl border border-emerald-500/60 bg-[#0E1626] p-8 shadow-2xl">
                                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/20 text-xl text-emerald-400">✓</span>
                                    <h3 className={`mt-4 text-3xl font-extrabold uppercase text-white ${displayClass}`}>
                                        Plan Received — Your Estimator Is On It.
                                    </h3>
                                    <p className="mt-2 text-[16px] leading-relaxed text-slate-300">
                                        We&apos;ve assigned your <strong className="text-white">{formTradeObj.label}</strong> package to your dedicated AU estimator. Expect a quick scope check within 10 minutes (AEST) and your colour-coded PDF + editable metric Excel BoQ within <strong className="text-white">10 hours</strong>.
                                    </p>
                                    <p className="mt-4 text-[14px] text-slate-400">
                                        Need to send extra addenda or revisions? Email{' '}
                                        <a href="mailto:odysseus@dooza.org" className="font-semibold text-[#F59E0B] underline">
                                            odysseus@dooza.org
                                        </a>
                                        .
                                    </p>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="rounded-2xl border border-slate-700/90 bg-white p-6 text-[#080D17] shadow-2xl sm:p-8"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                                        <div>
                                            <h3 className={`text-2xl font-extrabold uppercase tracking-tight text-[#080D17] ${displayClass}`}>
                                                Claim Your Free First Takeoff ($0 Upfront)
                                            </h3>
                                            <p className="text-[13px] text-slate-600">
                                                Takes 30 seconds · No credit card · 10-hour turnaround
                                            </p>
                                        </div>
                                        <span className={`rounded-md bg-emerald-100 px-2.5 py-1 text-[11px] font-bold uppercase text-emerald-800 ${monoClass}`}>
                                            12 Spots Left Before Dec 23
                                        </span>
                                    </div>

                                    {/* Dropzone */}
                                    <label className="mt-5 block cursor-pointer rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center transition hover:border-[#080D17] hover:bg-slate-100/70">
                                        <span className="block text-[15px] font-bold text-[#080D17]">
                                            {file ? `Attached: ${file.name}` : 'Drop Your Tender PDF Here (or Click to Browse)'}
                                        </span>
                                        <span className="mt-1 block text-[12px] text-slate-500">
                                            PDF, ZIP, PNG up to 25 MB · Larger EstimateOne sets? Paste the link below
                                        </span>
                                        <input
                                            type="file"
                                            accept=".pdf,.zip,.png,.jpg,.jpeg,.tif,.tiff"
                                            className="hidden"
                                            onChange={(e) => handleFilePick(e.target.files?.[0])}
                                        />
                                    </label>

                                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                        <label className="text-[13px] font-bold text-slate-700">
                                            Your Trade Package
                                            <select
                                                value={formTrade}
                                                onChange={(e) => setFormTrade(e.target.value)}
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] font-medium text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                            >
                                                {TRADES.map((t) => (
                                                    <option key={t.id} value={t.id}>
                                                        {t.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>

                                        <label className="text-[13px] font-bold text-slate-700">
                                            Work Email *
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                placeholder="you@yourcompany.com.au"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-bold text-slate-700">
                                            Your Name *
                                            <input
                                                name="name"
                                                required
                                                autoComplete="name"
                                                placeholder="Dave / Sarah"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-bold text-slate-700">
                                            Mobile (For 10-Min AEST Scope Check)
                                            <input
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="04XX XXX XXX"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-bold text-slate-700">
                                            Company Name
                                            <input
                                                name="company"
                                                autoComplete="organization"
                                                placeholder="e.g. Apex Ceilings Pty Ltd"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-bold text-slate-700">
                                            EstimateOne / Dropbox / Drive Link (Optional)
                                            <input
                                                name="link"
                                                type="url"
                                                placeholder="https://..."
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                            />
                                        </label>
                                    </div>

                                    <label className="mt-4 block text-[13px] font-bold text-slate-700">
                                        Scope Notes, Waste % or Tender Deadline (Optional)
                                        <textarea
                                            name="message"
                                            rows={3}
                                            placeholder={formTradeObj.placeholder}
                                            className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#080D17] focus:border-[#080D17] focus:outline-none"
                                        />
                                    </label>

                                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                                    {error && (
                                        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3.5 py-2.5 text-[14px] font-medium text-red-700">
                                            {error}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="mt-5 w-full cursor-pointer rounded-xl bg-[#F59E0B] px-6 py-4 text-[16px] font-extrabold text-[#080D17] shadow-lg shadow-amber-500/25 transition hover:bg-[#FBBF24] disabled:opacity-60"
                                    >
                                        {status === 'sending' ? 'Assigning Your Estimator…' : 'Get My Free 1st Takeoff (Back In 10 Hours) →'}
                                    </button>

                                    <p className="mt-3 text-center text-[12px] text-slate-500">
                                        $0 upfront · No card required · Backed by our Refund + AUD $100 Accuracy Penalty Guarantee
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6: QUICK ANSWERS */}
            <section className="bg-white py-16 sm:py-20">
                <div className="mx-auto max-w-4xl px-4 sm:px-6">
                    <p className={`text-[12px] font-bold uppercase tracking-widest text-emerald-700 ${monoClass}`}>
                        06 · Straight Answers
                    </p>
                    <h2 className={`mt-2 text-3xl font-extrabold uppercase tracking-tight text-[#080D17] sm:text-4xl ${displayClass}`}>
                        Frequently Asked Questions
                    </h2>
                    <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                        {faqs.map((f) => (
                            <div key={f.q} className="py-5">
                                <h3 className="text-[16px] font-bold text-[#080D17]">{f.q}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                            </div>
                        ))}
                    </div>

                    <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-[13px] text-slate-500">
                        <span>Dooza Australian Trade Estimating Desk · Adam Laboratory Inc.</span>
                        <div className="flex flex-wrap gap-5">
                            <a href="mailto:odysseus@dooza.org" className="underline hover:text-[#080D17]">odysseus@dooza.org</a>
                            <Link href="/takeoff" className="underline hover:text-[#080D17]">US Takeoffs</Link>
                            <Link href="/privacy" className="underline hover:text-[#080D17]">Privacy</Link>
                            <Link href="/terms" className="underline hover:text-[#080D17]">Terms</Link>
                        </div>
                    </footer>
                </div>
            </section>

            {/* Full-Screen Zoom Modal for WA Sample */}
            {zoomOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={sample.title}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
                    onClick={() => setZoomOpen(false)}
                >
                    <div className="relative max-h-[92vh] max-w-6xl overflow-auto rounded-2xl border border-slate-700 bg-[#080D17] p-3" onClick={(e) => e.stopPropagation()}>
                        <div className="mb-2 flex items-center justify-between px-2 py-1 text-white">
                            <span className="text-[14px] font-bold">{sample.title}</span>
                            <button
                                type="button"
                                onClick={() => setZoomOpen(false)}
                                className="cursor-pointer rounded-lg bg-slate-800 px-3 py-1 text-[13px] font-bold text-white hover:bg-slate-700"
                            >
                                Close ✕
                            </button>
                        </div>
                        <img src={sample.img} alt={sample.title} className="max-h-[82vh] w-auto rounded-lg" />
                    </div>
                </div>
            )}
        </>
    );
}
