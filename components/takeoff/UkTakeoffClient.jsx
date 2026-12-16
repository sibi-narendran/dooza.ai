'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const HIDDEN = ['gclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const MAX_BYTES = 25 * 1024 * 1024;

const ADS_CONV = {
    form: 'AW-10872232955/fRlFCMryu7YdEPu3pMAo',
    email: 'AW-10872232955/7d_-CJr8-bcdEPu3pMAo',
    call: 'AW-10872232955/V80vCIGylrgdEPu3pMAo',
    sms: 'AW-10872232955/IGgOCISylrgdEPu3pMAo',
};

const fireEvent = (name, params) => {
    try {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', name, params || {});
        }
    } catch (_) {}
};

const trackContact = (type, placement) => {
    const label = ADS_CONV[type];
    if (label) fireEvent('conversion', { send_to: label });
    fireEvent(`takeoff_${type}_click`, { market: 'UK', placement });
};

const TRADES = [
    {
        id: 'gyprock',
        label: 'British Gypsum / Drylining & Ceilings',
        apiTrade: 'drywall',
        standard: 'NBS · Metric m² & lm',
        headline: 'Plasterboard, Steel Studs, Acoustic & Metsec / MF Ceilings',
        summary: 'Every wall type, fire-rated FRL partition, wet-area board, and ceiling grid measured in metric m² and linear metres — ready for Builders’ Conference &amp; Glenigan or Causeway / Conquest.',
        units: ['m² Linings', 'lm Stud & Track', 'lm Cornice', 'each Bulkheads'],
        items: [
            '10mm / 13mm standard, Aquachek wet-area, Soundchek & FRL fire-rated plasterboard (m²)',
            '64mm / 92mm steel stud & track wall framing split by height and wall type (lm)',
            'Metsec / MF suspended ceiling grids, furring channels, acoustic tiles & insulation batts (m²)',
            'Shadowline, cornice, control joints, pelmets & bulkheads (lm)',
        ],
        placeholder: 'e.g. Level 2 office fit-out, 13mm FRL partitions + Metsec / MF ceiling grid, close Friday',
    },
    {
        id: 'roofing',
        label: 'Kingspan / Metal Roofing & Roofing',
        apiTrade: 'roofing',
        standard: 'BS 5534 / BS 6229 · Pitch-Adjusted m²',
        headline: 'Kingspan / Metal Roofing Sheeting, Flashings, Gutters & Sarking',
        summary: 'True pitch-adjusted roof area (never flat-plan guesses), full flashing schedules in linear metres, and waste % matched to your supplier sheet lengths.',
        units: ['m² Sheeting', 'lm Flashings', 'lm Gutters', 'each Penetrations'],
        items: [
            'Kingspan / Metal Roofing Trimdek, Klip-Lok, Custom Orb & wall cladding with pitch factor & waste % (m²)',
            'Ridge capping, valley trays, barge, apron & parapet flashings by girth (lm)',
            'Box gutters, eaves gutters, sumps, rainwater heads & downpipes (lm / each)',
            'Anticon blanket, sarking, safety mesh, skylights, whirlybirds & penetrations',
        ],
        placeholder: 'e.g. Warehouse re-roof, Kingspan / Metal Roofing Klip-Lok 700 + box gutters + Anticon blanket',
    },
    {
        id: 'concreting',
        label: 'Concreting & Formwork',
        apiTrade: 'other',
        standard: 'BS EN 1992 · Metric m³ & Tonnes',
        headline: 'Slabs, Footings, Edge Formwork & Rio Mesh / Bar',
        summary: 'Clean cubic metre pours split by MPa strength, linear metre edge boards, and full SL82/SL92 mesh sheets + N12/N16 bar tonnage with lap allowances.',
        units: ['m³ Concrete', 'm² Formwork', 'Sheets Mesh', 'kg / t Rio Bar'],
        items: [
            'Slab-on-ground, suspended slabs, thickenings, strip & pad footings by MPa grade (m³)',
            'Edge formwork, step-downs, rebated edges, plinths & hob formwork (m² / lm)',
            'SL72 / SL82 / SL92 / SL102 trench & square mesh sheets with lap & waste allowance',
            'N12 / N16 / N20 deformed bar schedules, ligatures, waffle pods, vapor barrier & saw cuts',
        ],
        placeholder: 'e.g. 2,400 m² tilt-panel slab, 32MPa, SL92 top/bottom mesh, edge thickening',
    },
    {
        id: 'electrical',
        label: 'Electrical & Comms',
        apiTrade: 'other',
        standard: 'BS 7671 (18th Ed) · Point & Run Counts',
        headline: 'Luminaires, GPOs, Switchboards & Cable Tray Runs',
        summary: 'Every light fitting, double GPO, data outlet, exit sign, and sub-main run colour-coded by circuit type so you verify every floor in 2 minutes.',
        units: ['each Fixtures', 'lm Cable Tray', 'lm Conduit', 'each Boards'],
        items: [
            'LED troffers, downlights, high-bays, emergency & exit luminaires by legend code (each)',
            'Single/double GPOs, weatherproof outlets, switches, dimmers & motion sensors (each)',
            'Main switchboards, distribution boards, metering & mechanical power isolators (each)',
            'Cable tray, ladder, catenary, underground conduit runs & Cat6A data outlets (lm / each)',
        ],
        placeholder: 'e.g. Medical centre tenancy fit-out, full lighting/power/data legend + DB schedule',
    },
    {
        id: 'plumbing',
        label: 'Plumbing & Hydraulic',
        apiTrade: 'other',
        standard: 'BS EN 806 / CIBSE · Fixtures & Pipework',
        headline: 'Sanitary Fixtures, Hot/Cold Runs, Drainage & Stormwater',
        summary: 'Full hydraulic takeoffs split by pipe diameter and material (copper, PEX, PVC, HDPE), fixture schedules, valves, and civil stormwater runs.',
        units: ['each Fixtures', 'lm Pipe Runs', 'each Valves/Pits', 'lm Drainage'],
        items: [
            'Sanitary fixtures, tapware, hot water units, TMVs, RPZ valves & floor wastes (each)',
            'Hot/cold water supply, gas lines & fire hose reels measured by diameter (lm)',
            'Sanitary sewer drainage, trade waste, grease traps & inspection openings (lm / each)',
            'Stormwater pits, downpipe connections, OSD tanks & roof drainage runs (lm / each)',
        ],
        placeholder: 'e.g. 12-townhouse hydraulic package, copper/PEX runs + sanitary fixture schedule',
    },
    {
        id: 'steel',
        label: 'Steel & Carpentry',
        apiTrade: 'other',
        standard: 'BS EN 1993 · Tonnage & Linear Metres',
        headline: 'Structural Steel, Purlins, Timber Framing & Fix-Out',
        summary: 'Columns, UB/UC beams, RHS posts, purlins, timber wall frames, roof trusses, decking, and skirting measured cleanly by section size and tonnage.',
        units: ['kg / t Steel', 'lm Beams/Purlins', 'm² Decking', 'each Connections'],
        items: [
            'UB, UC, PFC, RHS, SHS & angle sections converted cleanly to kg / tonnes (kg / t)',
            'Roof & wall purlins, girts, bridging, cleats, baseplates & hold-down bolts (lm / each)',
            'Timber stud framing, LVL/glulam beams, floor joists, bearers & roof trusses (lm / each)',
            'First & second fix carpentry, doors, architraves, skirting & external decking (lm / m²)',
        ],
        placeholder: 'e.g. Industrial shed structural steel + purlin schedule from S01–S08 drawings',
    },
    {
        id: 'painting',
        label: 'Painting & Flooring',
        apiTrade: 'other',
        standard: 'NBS · Net Wall & Floor m²',
        headline: 'Net Paintable Surfaces, Commercial Vinyl, Carpet & Epoxy',
        summary: 'Opening deductions handled properly, ceiling heights checked against elevations, and roll-width waste calculated for commercial vinyl, carpet tiles, and epoxy.',
        units: ['m² Walls', 'm² Flooring', 'lm Skirting', 'each Doors/Frames'],
        items: [
            'Internal/external wall & ceiling paint areas with window/door deductions & coat specs (m²)',
            'Doors, frames, reveals, balustrades, structural steel & feature trims (each / lm)',
            'Commercial sheet vinyl, coved skirting, carpet tiles, hybrid planks & epoxy (m² / lm)',
            'Floor prep, grinding, self-levelling compound, tactiles & stair nosings',
        ],
        placeholder: 'e.g. Aged care wing repaint + 1,100 m² commercial vinyl with coved skirting',
    },
    {
        id: 'fitout',
        label: 'Commercial Fit-Out',
        apiTrade: 'other',
        standard: 'RICS NRM2 · Full Trade Packages',
        headline: 'Glazed Partitions, Doors, Hardware & Joinery Schedules',
        summary: 'Built for D&C and commercial fit-out contractors pricing tight head-contractor deadlines on Builders’ Conference &amp; Glenigan — complete trade-by-trade Excel tabs.',
        units: ['lm Partitions', 'each Doors', 'm² Finishes', 'each Joinery'],
        items: [
            'Aluminium glazed shopfronts, acoustic double-glazed partitions & sliding tracks (lm / m²)',
            'Full door & hardware schedules matched to architectural door tags (each)',
            'Reception counters, tea-prep joinery, lockers, stone benchtops & splashbacks',
            'Make-good demolition zones, ceilings, flooring & painting split by tenancy/level',
        ],
        placeholder: 'e.g. 650 m² CBD office fit-out, glazed partitions, doors/hardware + joinery package',
    },
    {
        id: 'other',
        label: 'All Other Trades',
        apiTrade: 'other',
        standard: 'NBS · Custom Metric BoQ',
        headline: 'HVAC, Tiling, Masonry, Civil, Landscaping & Custom Trades',
        summary: 'If it can be measured from architectural, structural, or civil drawings, your dedicated estimator measures it in clean metric units.',
        units: ['m² Areas', 'lm Linear', 'm³ Volumes', 'each Counts'],
        items: [
            'HVAC mechanical ductwork, grilles, diffusers, condenser units & pipe runs',
            'Wall & floor tiling, waterproofing membranes, screeds & stone cladding (m²)',
            'Brickwork, blockwork, Hebel, rendering & external facade cladding (m²)',
            'Civil earthworks, cut/fill volumes, kerbing, asphalt, fencing & landscaping',
        ],
        placeholder: 'Tell us your trade package, drawings, and tender close date',
    },
];

const COMPARE = [
    { label: 'In-House Estimator', sub: '£55k–£80k/yr + NI + pension + software seats', price: '£6,500/mo', pct: '100%', tone: 'bg-slate-300' },
    { label: 'Ad-Hoc Estimating Bureaus (10 jobs)', sub: '£250–£500/job · 48–72h wait · rotating juniors', price: '£2,500/mo', pct: '36%', tone: 'bg-slate-400' },
    { label: 'Typical Estimating Retainers', sub: '10–15 jobs/mo · lock-in terms · upfront deposit', price: '£1,500–£3,000/mo', pct: '26%', tone: 'bg-slate-500' },
    {
        label: 'Dooza Trade Estimating Desk',
        sub: '1 dedicated human estimator · up to 10 jobs · 10h turnaround · £80 penalty guarantee',
        price: '£399/mo',
        pct: '8%',
        tone: 'bg-[#0F766E]',
        highlight: true,
    },
];

const SAMPLES = {
    roof: {
        title: 'Commercial Roofing & Cladding Markup (WA Project)',
        subtitle: 'Kingspan / Metal Roofing roof sheeting (m²), ridge/valley/barge flashings (lm) & box gutters — colour-keyed 1:1 to Excel',
        img: '/takeoff-au/plan-roof-markup.webp',
        metrics: [
            { k: 'Sheet Area', v: '1,482 m²' },
            { k: 'Flashings', v: '318 lm' },
            { k: 'Audit Time', v: '2 mins' },
        ],
    },
    steel: {
        title: 'Structural Steel & Framing Markup (WA Project)',
        subtitle: 'Columns, rafters, purlins & bracing colour-coded by section size — ready for Builders’ Conference &amp; Glenigan pricing',
        img: '/takeoff-au/plan-steel-markup.webp',
        metrics: [
            { k: 'Members', v: '146 items' },
            { k: 'Standard', v: 'NBS' },
            { k: 'Format', v: '.xlsx + PDF' },
        ],
    },
};

export default function UkTakeoffClient({ monoClass, faqs }) {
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

    const mailHref = `mailto:hercules@dooza.org?subject=${encodeURIComponent(`Free First Takeoff (${activeTrade.label}) — 10h Turnaround`)}`;
    const smsHref = `sms:+18555946841?&body=${encodeURIComponent(`Hi Dooza Desk, I want to send plans for my free first ${activeTrade.label} takeoff (10h turnaround, 24/7 desk).`)}`;

    useEffect(() => {
        try {
            const q = new URLSearchParams(window.location.search);
            HIDDEN.forEach((k) => {
                const v = q.get(k);
                if (v) {
                    hiddenRef.current[k] = v;
                    try { window.sessionStorage.setItem(`dooza_attr_${k}`, v); } catch (_) {}
                } else {
                    try {
                        const saved = window.sessionStorage.getItem(`dooza_attr_${k}`);
                        if (saved) hiddenRef.current[k] = saved;
                    } catch (_) {}
                }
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
            setError('File is over 25 MB. Paste your Builders’ Conference &amp; Glenigan, Dropbox, or Google Drive link below instead.');
            return;
        }
        setError('');
        setFile(f);
        if (!startedRef.current) {
            startedRef.current = true;
            fireEvent('takeoff_form_start', { trade: formTrade });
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
        fd.set('message', `[Trade: ${formTradeObj.label}] [24/7 Desk / 10h Turnaround] ${rawMsg}`.trim());
        fd.set('page', typeof window !== 'undefined' ? window.location.pathname : '/takeoff/uk');
        HIDDEN.forEach((k) => {
            if (hiddenRef.current[k]) fd.set(k, hiddenRef.current[k]);
        });
        try {
            const res = await fetch('/api/takeoff-lead', { method: 'POST', body: fd });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.ok) {
                throw new Error(data.error || 'Could not submit right now. Please email hercules@dooza.org directly.');
            }
            try {
                if (typeof window !== 'undefined' && window.gtag) {
                    const userEmail = String(fd.get('email') || '').trim();
                    const userPhone = String(fd.get('phone') || '').trim();
                    const userData = {};
                    if (userEmail) userData.email = userEmail;
                    if (userPhone) userData.phone_number = userPhone;
                    if (Object.keys(userData).length) {
                        window.gtag('set', 'user_data', userData);
                    }
                }
            } catch (_) {}
            fireEvent('conversion', { send_to: ADS_CONV.form });
            fireEvent('takeoff_form_submit', { market: 'UK', service: 'uk_takeoffs', trade: formTradeObj.label });
            setStatus('done');
        } catch (err) {
            setError(err.message);
            setStatus('idle');
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF9F7] text-[#0F172A] antialiased">
            {/* Top Announcement Strip — Ink + Signal Amber */}
            <div className="bg-[#0F172A] text-white">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center text-[12px] sm:text-[13px]">
                    <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F172A] shadow-sm ${monoClass}`}>
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0F172A]" />
                        Open 24/7 Across Christmas &amp; New Year · Zero Shutdown
                    </span>
                    <span className="text-slate-200">
                        <strong className="text-white">We work non-stop right through the holidays:</strong> send plans today,{' '}
                        <strong className="text-teal-300">finished takeoff back in 10 hours</strong>.
                    </span>
                </div>
            </div>

            {/* Sticky Light Brand Header (Official Dooza Wordmark) */}
            <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAF9F7]/95 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <Link href="/takeoff/uk" className="flex items-center gap-3">
                        <img
                            src="/brand/dooza-wordmark-light.png"
                            alt="Dooza"
                            className="h-8 w-auto"
                        />
                        <span className="hidden h-5 w-px bg-slate-300 sm:inline-block" aria-hidden="true" />
                        <span className="hidden text-[13px] font-semibold text-slate-600 sm:inline">
                            Trade Estimating Desk
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-7 text-[14px] font-medium text-slate-600 lg:flex">
                        <a href="#trades" className="transition hover:text-[#0F172A]">Trades</a>
                        <a href="#proof" className="transition hover:text-[#0F172A]">Live Sample</a>
                        <a href="#estimator" className="transition hover:text-[#0F172A]">Your Estimator</a>
                        <a href="#why-499" className="transition hover:text-[#0F172A]">Why £399/mo</a>
                        <a href="#guarantee" className="font-semibold text-[#0F766E] transition hover:text-[#115E59]">£80 Guarantee</a>
                    </nav>

                    <button
                        type="button"
                        onClick={() => jumpToClaim(activeTradeId)}
                        className="cursor-pointer rounded-full bg-[#0F766E] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#115E59] sm:text-[14px]"
                    >
                        1st Job Free (£0)
                    </button>
                </div>
            </header>

            {/* HERO — Editorial Warm White + Sleek Vertical 9:16 Video Showcase */}
            <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#FAF9F7]">
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.35]"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(15, 118, 110, 0.14), transparent 45%), radial-gradient(circle at 12% 88%, rgba(245, 158, 11, 0.08), transparent 40%)',
                    }}
                />
                <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
                    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                        {/* Left Column (7 cols) */}
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-3.5 py-1.5 text-[12px] font-semibold text-[#0F766E]">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
                                Team Available 24/7 · We Always Reply Within 5 Mins · RICS NRM2, SMM7 &amp; NBS Ready
                            </div>

                            <h1 className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-tight text-[#0F172A] sm:text-[50px] lg:text-[56px]">
                                UK Construction Takeoff &amp; BOQ Service{' '}
                                <span className="text-[#0F766E]">in 10 hours.</span>
                            </h1>

                            <p className="mt-5 max-w-[52ch] text-[18px] leading-relaxed text-slate-600">
                                We work 24/7 with zero breaks — shortest turnaround of finished work, zero backlog. Get your{' '}
                                <strong className="font-semibold text-[#0F172A]">colour-coded PDF + editable Excel</strong> back in{' '}
                                <strong className="font-semibold text-[#0F172A]">10 hours</strong>. Check every number first — pay{' '}
                                <strong className="font-semibold text-[#0F172A]">£0 upfront</strong>.
                            </p>

                            {/* Ultra-Skimmable 3-Point Proof List */}
                            <ul className="mt-6 space-y-2.5 text-[15px] text-slate-700">
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/10 text-[12px] font-bold text-[#0F766E]">✓</span>
                                    <span><strong className="text-[#0F172A]">First job completely on us</strong> — any live tender, zero deposit, no card.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/10 text-[12px] font-bold text-[#0F766E]">✓</span>
                                    <span><strong className="text-[#0F172A]">One dedicated human estimator</strong> — learns your waste %, exclusions, and even your future rates.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/15 text-[12px] font-bold text-amber-700">✓</span>
                                    <span><strong className="text-[#0F172A]">100% refund + £80 cash penalty</strong> — paid to you if we miss a measurement.</span>
                                </li>
                            </ul>

                            {/* Primary + Instant Contact Action Buttons */}
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => jumpToClaim(activeTradeId)}
                                    className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0F766E] px-7 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-teal-900/15 transition hover:bg-[#115E59]"
                                >
                                    Upload 1st Plan Free (£0)
                                    <span aria-hidden="true">→</span>
                                </button>
                                <a
                                    href={mailHref}
                                    onClick={() => trackContact("email", "hero")}
                                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-[14px] font-bold text-[#0F172A] shadow-xs transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                >
                                    ✉ Email hercules@dooza.org
                                </a>
                                <a
                                    href="tel:+18555946841"
                                    onClick={() => trackContact("call", "hero")}
                                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-[14px] font-bold text-[#0F172A] shadow-xs transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                >
                                    ☎ Call +1 (855) 594-6841
                                </a>
                            </div>

                            {/* Immediate Forward & Text Strip */}
                            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-[13px] text-slate-600 shadow-2xs">
                                <span className="font-semibold text-[#0F172A]">Want to start right now?</span>
                                <span>Forward your Builders’ Conference &amp; Glenigan email, call, or text us — <strong className="text-[#0F172A]">we always reply within 5 minutes</strong>, 24/7.</span>
                                <a href={smsHref} onClick={() => trackContact("sms", "hero")} className="font-bold text-[#0F766E] underline decoration-teal-300 underline-offset-4 hover:text-[#115E59]">
                                    Text +1 (855) 594-6841 →
                                </a>
                            </div>
                        </div>

                        {/* Right Column (5 cols): Sleek 9:16 Vertical Video Frame (ZERO BLACK BARS!) */}
                        <aside className="flex flex-col items-center lg:col-span-5">
                            <div className="w-full max-w-[320px] overflow-hidden rounded-[28px] border border-slate-200 bg-[#0F172A] p-2.5 shadow-[0_32px_70px_-24px_rgba(15,23,42,0.4)]">
                                <div className="mb-2 flex items-center justify-between px-2.5 pt-0.5">
                                    <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                                        <span className="h-2 w-2 rounded-full bg-red-500" />
                                        Watch · 44 sec
                                    </span>
                                    <span className={`rounded-full bg-[#0F766E]/30 px-2 py-0.5 text-[10px] font-bold text-teal-300 ${monoClass}`}>
                                        10H TURNAROUND
                                    </span>
                                </div>

                                <div className="overflow-hidden rounded-[20px] bg-black">
                                    <video
                                        controls
                                        playsInline
                                        preload="none"
                                        poster="/videos/dooza-game-day-poster.webp"
                                        className="aspect-[9/16] w-full object-cover"
                                        src="/videos/dooza-game-day.mp4"
                                    >
                                        Your browser does not support HTML5 video.
                                    </video>
                                </div>

                                <div className="mt-2.5 grid grid-cols-3 divide-x divide-slate-800 rounded-2xl bg-slate-900/90 py-2.5 text-center">
                                    <div className="px-1">
                                        <p className={`text-[14px] font-bold text-white ${monoClass}`}>10 HRS</p>
                                        <p className="text-[10px] text-slate-400">Turnaround</p>
                                    </div>
                                    <div className="px-1">
                                        <p className={`text-[14px] font-bold text-teal-400 ${monoClass}`}>£399/MO</p>
                                        <p className="text-[10px] text-slate-400">Up to 10 Jobs</p>
                                    </div>
                                    <div className="px-1">
                                        <p className={`text-[14px] font-bold text-[#F59E0B] ${monoClass}`}>+£80</p>
                                        <p className="text-[10px] text-slate-400">Penalty</p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* Clean Stack & Standards Bar */}
            <section className="border-b border-slate-200/80 bg-white">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
                    <span className={`text-[11px] font-bold uppercase tracking-widest text-slate-400 ${monoClass}`}>
                        Drop Straight Into:
                    </span>
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] font-semibold text-slate-700">
                        <span>Builders’ Conference &amp; Glenigan</span>
                        <span>Causeway &amp; Conquest</span>
                        <span>CostX</span>
                        <span>PlanSwift</span>
                        <span>Editable Excel (.xlsx)</span>
                        <span className={`rounded-full bg-teal-50 px-3 py-1 text-[12px] font-bold text-[#0F766E] ${monoClass}`}>
                            NBS · RICS NRM2 · Metric (m², lm, m³)
                        </span>
                    </div>
                </div>
            </section>

            {/* SECTION 1: INTERACTIVE TRADE PACKAGES (8 CORE + ALL OTHER TRADES) */}
            <section id="trades" className="border-b border-slate-200/80 bg-[#FAF9F7] py-16 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="max-w-2xl">
                        <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                            01 · Trade-Specific Takeoffs
                        </p>
                        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                            Pick your trade. See exactly what we measure.
                        </h2>
                        <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
                            Clean metric quantities — never guesswork, never US imperial units. Select your trade below.
                        </p>
                    </div>

                    {/* Trade Selector Pills */}
                    <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Trade packages">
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
                                    className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-semibold transition ${
                                        selected
                                            ? 'bg-[#0F172A] text-white shadow-sm'
                                            : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E]'
                                    }`}
                                >
                                    {t.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Trade Detail Card */}
                    <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
                        <div className="grid lg:grid-cols-12">
                            <div className="border-b border-slate-200/80 p-6 sm:p-9 lg:col-span-7 lg:border-b-0 lg:border-r">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className={`rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 ${monoClass}`}>
                                        {activeTrade.standard}
                                    </span>
                                    <span className={`rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-[#0F766E] ${monoClass}`}>
                                        10-Hour Overnight Delivery
                                    </span>
                                </div>

                                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                                    {activeTrade.headline}
                                </h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{activeTrade.summary}</p>

                                <ul className="mt-6 space-y-3">
                                    {activeTrade.items.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-[15px] text-slate-700">
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[12px] font-bold text-[#0F766E]">
                                                ✓
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-col justify-between bg-[#FAF9F7] p-6 sm:p-9 lg:col-span-5">
                                <div>
                                    <p className={`text-[11px] font-bold uppercase tracking-widest text-slate-500 ${monoClass}`}>
                                        Metric Output Units
                                    </p>
                                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                                        {activeTrade.units.map((u) => (
                                            <div key={u} className={`rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#0F172A] ${monoClass}`}>
                                                {u}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 rounded-2xl border border-teal-200/80 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">Your rates stay 100% private</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Every Excel sheet starts with raw quantities + blank rate columns. Later, once you trust your estimator, they can remember and pre-fill your own labour &amp; supplier rates too.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => jumpToClaim(activeTrade.id)}
                                    className="mt-6 w-full cursor-pointer rounded-full bg-[#0F766E] px-5 py-3.5 text-[15px] font-bold text-white shadow-sm transition hover:bg-[#115E59]"
                                >
                                    Get 1st {activeTrade.label} Takeoff Free (£0) →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: LIVE VISUAL PROOF (ZOOMABLE WA PLANS + 1-CLICK EXCEL DOWNLOAD) */}
            <section id="proof" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                02 · Proof Before You Pay
                            </p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                                Check every number in 2 minutes. Inspect a real sample now.
                            </h2>
                            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
                                Every line in Excel matches a colour highlight on the PDF — impossible to fake, effortless to audit.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href="/takeoff/templates/UK_NRM2_Metric_BoQ_Template_Dooza.xlsx"
                                download
                                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-slate-800"
                            >
                                ↓ Download Sample Excel (.xlsx)
                            </a>
                            <a
                                href="/takeoff-au/AU_MarkedUp_Takeoff_Sample_WA-10-2026.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-[14px] font-bold text-[#0F172A] transition hover:border-[#0F766E] hover:text-[#0F766E]"
                            >
                                ↗ Open Marked-Up PDF
                            </a>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-6 lg:grid-cols-12">
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#0F172A] shadow-md lg:col-span-8">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setActiveSample('roof')}
                                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                                            activeSample === 'roof' ? 'bg-[#0F766E] text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        Roofing Markup
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveSample('steel')}
                                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                                            activeSample === 'steel' ? 'bg-[#0F766E] text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        Steel Markup
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setZoomOpen(true)}
                                    className={`cursor-pointer rounded-full border border-slate-600 px-3.5 py-1 text-[12px] font-semibold text-slate-200 hover:border-white hover:text-white ${monoClass}`}
                                >
                                    ⤢ Zoom Full Screen
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => setZoomOpen(true)}
                                className="group block w-full cursor-zoom-in overflow-hidden bg-slate-950"
                            >
                                <img
                                    src={sample.img}
                                    alt={sample.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-[320px] w-full object-contain transition duration-300 group-hover:scale-[1.02] sm:h-[400px]"
                                />
                            </button>

                            <div className="border-t border-slate-800 bg-slate-900/90 px-5 py-3.5">
                                <p className="text-[14px] font-bold text-white">{sample.title}</p>
                                <p className="mt-0.5 text-[13px] text-slate-400">{sample.subtitle}</p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#FAF9F7] p-6 sm:p-7 lg:col-span-4">
                            <div>
                                <p className={`text-[11px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                    3 Files Back In 10 Hours
                                </p>
                                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                                    Ready to price in minutes
                                </h3>

                                <div className="mt-5 space-y-3.5">
                                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">1. Editable Metric Excel (.xlsx)</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Unlocked formulas in m², lm, m³ — paste straight into Builders’ Conference &amp; Glenigan or Causeway / Conquest.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">2. Colour-Coded PDF</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Every wall, roof plane, slab, or fixture highlighted so you spot-check in 2 minutes.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">3. 1-Page Missing-Items Flag</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            We flag scale conflicts and missing specs before you submit so you protect your margin.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
                                {sample.metrics.map((m) => (
                                    <div key={m.k} className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/80">
                                        <p className={`text-[13px] font-bold text-[#0F172A] ${monoClass}`}>{m.v}</p>
                                        <p className="text-[11px] text-slate-500">{m.k}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: ONE DEDICATED HUMAN ESTIMATOR + HOLIDAY PLAYBOOK */}
            <section id="estimator" className="border-b border-slate-200/80 bg-[#FAF9F7] py-16 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="max-w-2xl">
                        <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                            03 · Your Dedicated Estimator
                        </p>
                        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                            One real human assigned to your company — not a rotating pool.
                        </h2>
                        <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
                            No re-explaining your waste % on every job. Your estimator learns how you build and stays with you job after job.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-[14px] font-bold text-[#0F766E] ${monoClass}`}>01</span>
                            <h3 className="mt-5 text-[18px] font-bold text-[#0F172A]">Scope check in &lt;10 mins</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                                Before measuring a single line, your estimator confirms your trade package, exclusions, waste %, and preferred Excel layout.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-[14px] font-bold text-[#0F766E] ${monoClass}`}>02</span>
                            <h3 className="mt-5 text-[18px] font-bold text-[#0F172A]">Remembers your pricing rules</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                                Start with raw quantities only. Once you trust your estimator, share your labour rates and supplier codes — they&apos;ll remember them for future jobs too.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-amber-200 bg-amber-50/50 p-7 shadow-2xs">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F59E0B]/20 text-[14px] font-bold text-amber-800 ${monoClass}`}>03</span>
                            <h3 className="mt-5 text-[18px] font-bold text-[#0F172A]">Zero breaks — we work 24/7</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                                Nights, weekends, and public holidays — our desk never shuts down. Send plans anytime and get the <strong className="text-[#0F172A]">shortest turnaround of finished work</strong>: back in <strong className="text-[#0F172A]">10 hours</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: WHY ONLY £399/MO? (SKEPTICISM KILLER) + £80 PENALTY GUARANTEE */}
            <section id="why-499" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                        {/* Left: Straight Answer to "£399 Skepticism" + Price Anchor */}
                        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#FAF9F7] p-7 sm:p-9 lg:col-span-7">
                            <div>
                                <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                    04 · Honest Pricing
                                </p>
                                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A]">
                                    &ldquo;Why is it £399/mo instead of £2,500/mo?&rdquo;
                                </h2>
                                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                                    Fair question — most builders get burned by cheap estimating spam. Here is the straight reason our price is 70–83% lower without cutting corners:
                                </p>

                                <ul className="mt-5 space-y-2.5 text-[14px] text-slate-700">
                                    <li className="flex items-start gap-2.5">
                                        <span className="mt-0.5 font-bold text-[#0F766E]">1.</span>
                                        <span><strong className="text-[#0F172A]">Zero London office overhead:</strong> you pay for dedicated measuring hours, not fancy city rent or account managers.</span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <span className="mt-0.5 font-bold text-[#0F766E]">2.</span>
                                        <span><strong className="text-[#0F172A]">Quantities-first workflow:</strong> we don&apos;t bill bloated QS consulting fees — you get clean, audit-ready numbers fast.</span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <span className="mt-0.5 font-bold text-[#0F766E]">3.</span>
                                        <span><strong className="text-[#0F172A]">Direct-to-trade pod model:</strong> capped at 12 active trade desks per estimator pod so every job hits our 10-hour turnaround without agency markups.</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Clean Visual Price Anchor Bars */}
                            <div className="mt-8 space-y-3 border-t border-slate-200 pt-6">
                                {COMPARE.map((row) => (
                                    <div
                                        key={row.label}
                                        className={`rounded-2xl border p-4 ${
                                            row.highlight
                                                ? 'border-[#0F766E] bg-white shadow-sm ring-1 ring-[#0F766E]/15'
                                                : 'border-slate-200/80 bg-white/70'
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div>
                                                <p className={`text-[15px] font-bold ${row.highlight ? 'text-[#0F766E]' : 'text-[#0F172A]'}`}>
                                                    {row.label}
                                                </p>
                                                <p className="text-[12px] text-slate-500">{row.sub}</p>
                                            </div>
                                            <p className={`text-[18px] font-extrabold ${row.highlight ? 'text-[#0F766E]' : 'text-slate-700'} ${monoClass}`}>
                                                {row.price}
                                            </p>
                                        </div>
                                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                            <div className={`h-full rounded-full ${row.tone}`} style={{ width: row.pct }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Ironclad £80 Mistake Penalty Guarantee */}
                        <div id="guarantee" className="flex flex-col justify-between rounded-3xl bg-[#0F172A] p-7 text-white shadow-xl sm:p-9 lg:col-span-5">
                            <div>
                                <span className={`inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F59E0B] ${monoClass}`}>
                                    Ironclad Accuracy Guarantee
                                </span>

                                <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white">
                                    If we make a mistake, we refund your money{' '}
                                    <span className="text-[#F59E0B]">+ pay you £80 in penalty.</span>
                                </h3>

                                <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                                    Spam shops hide behind disclaimers. We put real cash on the line: if you catch a missed measurement or scale error on any takeoff we deliver, we refund that job AND pay you <strong className="text-white">£80 cash penalty</strong> — no arguments.
                                </p>

                                <div className="mt-7 space-y-3">
                                    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
                                        <p className={`text-[15px] font-bold text-teal-400 ${monoClass}`}>£0 UPFRONT FIRST JOB</p>
                                        <p className="mt-1 text-[13px] text-slate-300">
                                            Don&apos;t take our word for it — test us free on a real live tender first.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
                                        <p className={`text-[15px] font-bold text-[#F59E0B] ${monoClass}`}>24/7 · ZERO BREAKS · 10H TURNAROUND</p>
                                        <p className="mt-1 text-[13px] text-slate-300">
                                            Our estimating desk runs non-stop 365 days a year so you get finished takeoffs fast and never miss a tender deadline.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => jumpToClaim(activeTradeId)}
                                className="mt-8 w-full cursor-pointer rounded-full bg-[#F59E0B] px-6 py-4 text-[15px] font-extrabold text-[#0F172A] transition hover:bg-[#FBBF24]"
                            >
                                Test Us Free On Your Next Tender →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5: INSTANT PLAN UPLOAD + 24/7 DIRECT CONTACT */}
            <section id="claim-desk" className="border-b border-slate-200/80 bg-[#FAF9F7] py-16 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                        {/* Left pitch & 24/7 buttons */}
                        <div className="lg:col-span-5">
                            <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                05 · Start In 30 Seconds
                            </p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                                First job is on us. Back in 10 hours.
                            </h2>
                            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
                                Upload your PDF, paste an Builders’ Conference &amp; Glenigan link, or just email / call / text us right now. Our team is available <strong className="text-[#0F172A]">24/7</strong> to talk through your trade and get straight to work.
                            </p>

                            <div className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
                                    <p className={`text-[11px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                        Team Available 24/7 — We Always Reply Within 5 Mins
                                    </p>
                                </div>
                                <p className="mt-2 text-[14px] text-slate-600">
                                    Forward your Builders’ Conference &amp; Glenigan invite or share job details immediately — we always reply within 5 minutes and get straight to work.
                                </p>

                                <div className="mt-4 flex flex-col gap-2.5">
                                    <a
                                        href={mailHref}
                                        onClick={() => trackContact("email", "desk_card")}
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-[#115E59]"
                                    >
                                        ✉ Email hercules@dooza.org
                                    </a>
                                    <a
                                        href="tel:+18555946841"
                                        onClick={() => trackContact("call", "desk_card")}
                                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-[14px] font-bold text-[#0F172A] transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                    >
                                        ☎ Call +1 (855) 594-6841
                                    </a>
                                    <a
                                        href={smsHref}
                                        onClick={() => trackContact("sms", "desk_card")}
                                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-[14px] font-bold text-[#0F172A] transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                    >
                                        💬 Text Plans to +1 (855) 594-6841
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right form */}
                        <div className="lg:col-span-7">
                            {status === 'done' ? (
                                <div className="rounded-3xl border border-[#0F766E] bg-white p-8 shadow-sm">
                                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-xl font-bold text-[#0F766E]">✓</span>
                                    <h3 className="mt-4 text-2xl font-extrabold text-[#0F172A]">
                                        Plan received — your estimator is on it.
                                    </h3>
                                    <p className="mt-2 text-[16px] leading-relaxed text-slate-600">
                                        We&apos;ve assigned your <strong className="text-[#0F172A]">{formTradeObj.label}</strong> package to your dedicated estimator. Expect a quick scope check shortly and your colour-coded PDF + editable Excel within <strong className="text-[#0F172A]">10 hours</strong>.
                                    </p>
                                    <p className="mt-4 text-[14px] text-slate-500">
                                        Need to forward extra addenda? Email{' '}
                                        <a href="mailto:hercules@dooza.org" className="font-semibold text-[#0F766E] underline">
                                            hercules@dooza.org
                                        </a>
                                        .
                                    </p>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                                        <div>
                                            <h3 className="text-xl font-extrabold text-[#0F172A]">
                                                Upload Your First Plan Free (£0)
                                            </h3>
                                            <p className="text-[13px] text-slate-500">
                                                No credit card · We always reply within 5 mins · 10-hour turnaround · £80 penalty guarantee
                                            </p>
                                        </div>
                                        <span className={`rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ${monoClass}`}>
                                            24/7 · 10h Turnaround
                                        </span>
                                    </div>

                                    <label className="mt-5 block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 bg-[#FAF9F7] p-5 text-center transition hover:border-[#0F766E] hover:bg-teal-50/30">
                                        <span className="block text-[15px] font-bold text-[#0F172A]">
                                            {file ? `Attached: ${file.name}` : 'Drop Your Tender PDF Here (or Click to Browse)'}
                                        </span>
                                        <span className="mt-1 block text-[12px] text-slate-500">
                                            PDF, ZIP, PNG up to 25 MB · Larger Builders’ Conference &amp; Glenigan set? Paste the link below
                                        </span>
                                        <input
                                            type="file"
                                            accept=".pdf,.zip,.png,.jpg,.jpeg,.tif,.tiff"
                                            className="hidden"
                                            onChange={(e) => handleFilePick(e.target.files?.[0])}
                                        />
                                    </label>

                                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Trade Package
                                            <select
                                                value={formTrade}
                                                onChange={(e) => setFormTrade(e.target.value)}
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            >
                                                {TRADES.map((t) => (
                                                    <option key={t.id} value={t.id}>
                                                        {t.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Work Email *
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                placeholder="you@yourcompany.co.uk"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Your Name *
                                            <input
                                                name="name"
                                                required
                                                autoComplete="name"
                                                placeholder="Dave / Sarah"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Mobile (For Quick Scope Check)
                                            <input
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="07XXX XXXXXX"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Company Name
                                            <input
                                                name="company"
                                                autoComplete="organization"
                                                placeholder="e.g. Apex Drylining Ltd"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Builders’ Conference &amp; Glenigan / Dropbox / Drive Link
                                            <input
                                                name="link"
                                                type="url"
                                                placeholder="https://..."
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>
                                    </div>

                                    <label className="mt-4 block text-[13px] font-semibold text-slate-700">
                                        Scope Notes, Waste % or Tender Close Date (Optional)
                                        <textarea
                                            name="message"
                                            rows={3}
                                            placeholder={formTradeObj.placeholder}
                                            className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                        />
                                    </label>

                                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                                    {error && (
                                        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-[14px] font-medium text-red-700">
                                            {error}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="mt-5 w-full cursor-pointer rounded-full bg-[#0F766E] px-6 py-4 text-[16px] font-bold text-white shadow-md shadow-teal-900/15 transition hover:bg-[#115E59] disabled:opacity-60"
                                    >
                                        {status === 'sending' ? 'Assigning Your Estimator…' : 'Get My Free 1st Takeoff (Back In 10 Hours) →'}
                                    </button>

                                    <p className="mt-3 text-center text-[12px] text-slate-500">
                                        £0 upfront · No card required · Backed by our 100% Refund + £80 Penalty Guarantee
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6: STRAIGHT ANSWERS */}
            <section className="bg-white py-16 sm:py-20">
                <div className="mx-auto max-w-4xl px-4 sm:px-6">
                    <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                        06 · Straight Answers
                    </p>
                    <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A]">
                        Frequently Asked Questions
                    </h2>
                    <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                        {faqs.map((f) => (
                            <div key={f.q} className="py-5">
                                <h3 className="text-[16px] font-bold text-[#0F172A]">{f.q}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-500">
                        <span className="font-semibold text-slate-700">UK trade pages:</span>
                        <Link href="/takeoff/uk/drywall" className="underline hover:text-[#0F766E]">Drylining &amp; MF Ceilings</Link>
                        <Link href="/takeoff/uk/roofing" className="underline hover:text-[#0F766E]">Roofing &amp; Cladding</Link>
                        <Link href="/takeoff/uk/electrical" className="underline hover:text-[#0F766E]">Electrical &amp; Comms</Link>
                        <Link href="/takeoff/uk/plumbing-mechanical" className="underline hover:text-[#0F766E]">Plumbing &amp; Mechanical (M&amp;E)</Link>
                        <Link href="/takeoff/uk/concrete-groundworks" className="underline hover:text-[#0F766E]">Concrete &amp; Groundworks</Link>
                        <Link href="/takeoff/uk/brickwork-masonry" className="underline hover:text-[#0F766E]">Brickwork &amp; Masonry</Link>
                        <Link href="/takeoff/uk/painting-decorating" className="underline hover:text-[#0F766E]">Painting &amp; Decorating</Link>
                        <Link href="/takeoff/uk/flooring" className="underline hover:text-[#0F766E]">Flooring &amp; Tiling</Link>
                        <Link href="/takeoff/uk/carpentry-joinery" className="underline hover:text-[#0F766E]">Carpentry &amp; Joinery</Link>
                        <Link href="/takeoff/uk/groundworks-civils" className="underline hover:text-[#0F766E]">Groundworks &amp; Civils</Link>
                        <Link href="/takeoff/templates" className="underline hover:text-[#0F766E]">Free NRM2 Templates (.xlsx)</Link>
                        <span className="font-semibold text-slate-700">Guides:</span>
                        <Link href="/takeoff/cost" className="underline hover:text-[#0F766E]">Takeoff Cost Guide</Link>
                        <Link href="/takeoff/audit" className="underline hover:text-[#0F766E]">Free 2–4h Audit</Link>
                        <Link href="/takeoff/example" className="underline hover:text-[#0F766E]">More Samples</Link>
                        <Link href="/blog/construction-takeoff-service-open-christmas-holidays" className="underline hover:text-[#0F766E]">Open 24/7 on Christmas</Link>
                        <Link href="/blog/construction-estimating-boq-services-australia-2026" className="underline hover:text-[#0F766E]">AU BOQ Guide</Link>
                        <Link href="/blog/buildxact-vs-costx-vs-outsourced-takeoffs-australia-2026" className="underline hover:text-[#0F766E]">Buildxact vs. CostX</Link>
                        <Link href="/blog/quantity-surveyor-cost-vs-outsourced-estimating-australia-2026" className="underline hover:text-[#0F766E]">QS Cost vs. Desk</Link>
                        <Link href="/blog/buildsoft-cubit-vs-buildxact-vs-outsourced-takeoffs-australia-2026" className="underline hover:text-[#0F766E]">Cubit vs. Buildxact</Link>
                        <Link href="/blog/groundplan-vs-buildxact-vs-outsourced-takeoffs-australia-2026" className="underline hover:text-[#0F766E]">Groundplan vs. Buildxact</Link>
                        <Link href="/blog/buildxact-alternatives-australia-2026" className="underline hover:text-[#0F766E]">Buildxact Alternatives</Link>
                        <Link href="/blog/buildsoft-cubit-alternatives-australia-2026" className="underline hover:text-[#0F766E]">Cubit Alternatives</Link>
                        <Link href="/blog/groundplan-alternatives-australia-2026" className="underline hover:text-[#0F766E]">Groundplan Alternatives</Link>
                        <Link href="/blog/rib-costx-alternatives-australia-uk-2026" className="underline hover:text-[#0F766E]">RIB CostX Alternatives (AU &amp; UK)</Link>
                        <Link href="/blog/livecosts-alternatives-uk-australia-2026" className="underline hover:text-[#0F766E]">LiveCosts Alternatives (UK &amp; AU)</Link>
                        <Link href="/takeoff/templates" className="underline hover:text-[#0F766E]">Free BoQ Templates</Link>
                        <Link href="/takeoff" className="underline hover:text-[#0F766E]">US Estimating Desk</Link>
                        <Link href="/takeoff/au" className="underline hover:text-[#0F766E]">Australia Desk ($499/mo)</Link>
                    </div>

                    <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-[13px] text-slate-500">
                        <div className="flex items-center gap-3">
                            <img src="/brand/dooza-wordmark-light.png" alt="Dooza" loading="lazy" decoding="async" className="h-6 w-auto opacity-80" />
                            <span>Trade Estimating Desk · Adam Laboratory Inc. · 131 Continental Dr, Suite 305, Newark, DE 19713</span>
                        </div>
                        <div className="flex flex-wrap gap-5">
                            <a href="mailto:hercules@dooza.org" className="underline hover:text-[#0F172A]">hercules@dooza.org</a>
                            <a href="tel:+18555946841" className="underline hover:text-[#0F172A]">+1 (855) 594-6841</a>
                            <Link href="/privacy" className="underline hover:text-[#0F172A]">Privacy</Link>
                            <Link href="/terms" className="underline hover:text-[#0F172A]">Terms</Link>
                        </div>
                    </footer>
                </div>
            </section>

            {/* Full-Screen Zoom Modal */}
            {zoomOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={sample.title}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
                    onClick={() => setZoomOpen(false)}
                >
                    <div className="relative max-h-[92vh] max-w-6xl overflow-auto rounded-2xl border border-slate-700 bg-[#0F172A] p-3" onClick={(e) => e.stopPropagation()}>
                        <div className="mb-2 flex items-center justify-between px-2 py-1 text-white">
                            <span className="text-[14px] font-bold">{sample.title}</span>
                            <button
                                type="button"
                                onClick={() => setZoomOpen(false)}
                                className="cursor-pointer rounded-full bg-slate-800 px-3.5 py-1 text-[13px] font-bold text-white hover:bg-slate-700"
                            >
                                Close ✕
                            </button>
                        </div>
                        <img src={sample.img} alt={sample.title} className="max-h-[82vh] w-auto rounded-lg" />
                    </div>
                </div>
            )}
        </div>
    );
}
