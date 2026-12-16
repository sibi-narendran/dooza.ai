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
    fireEvent(`takeoff_${type}_click`, { market: 'US', placement });
};

const TRADES = [
    {
        id: 'drywall',
        label: 'Drywall & ACT Ceilings',
        apiTrade: 'drywall',
        standard: 'CSI Div 09 · Imperial SF & LF',
        headline: 'Gypsum Board, Metal Studs, ACT Grids & Sound Insulation',
        summary: 'Every partition type, fire-rated assembly, moisture-resistant board, and ceiling grid measured in clean SF and LF — ready for BuildingConnected, PlanSwift, or Quick Bid.',
        units: ['SF Board', 'LF Stud & Track', 'SF ACT Ceiling', 'LF Corner Bead'],
        items: [
            '5/8" Type X, moisture/mold-resistant, abuse-resistant & shaftwall gypsum board (SF / 4x12 sheets)',
            '3-5/8" & 6" light-gauge metal stud and track framing split by wall type and height (LF / each)',
            '2x2 & 2x4 acoustical ceiling tile (ACT) grids, wall angles, furring & batt insulation (SF)',
            'Corner bead, J-bead, control joints, soffits, bulkheads & fire-caulked head-of-wall runs (LF)',
        ],
        placeholder: 'e.g. 3-story medical office TI, 5/8" Type X partitions + 2x2 ACT ceiling grid, bid due Friday',
    },
    {
        id: 'roofing',
        label: 'Roofing & Siding',
        apiTrade: 'roofing',
        standard: 'CSI Div 07 · Pitch-Adjusted Squares',
        headline: 'TPO, EPDM, Standing Seam, Shingles, Flashings & Insulation',
        summary: 'True pitch-adjusted roof areas (never flat-plan guesses), complete edge metal and flashing linear footage, and clean waste % matched to your supplier bundles.',
        units: ['Squares Area', 'LF Flashings', 'SF Tapered Iso', 'Each Penetrations'],
        items: [
            'TPO, EPDM, PVC membrane, standing seam metal & architectural shingles with pitch factor & waste (Squares / SF)',
            'Ridge cap, hip, valley, rake, drip edge, coping cap & counterflashing by girth (LF)',
            'Polyiso insulation, tapered cricket boards, cover boards, vapor retarder & parapet walls (SF)',
            'Roof drains, scuppers, HVAC curbs, pipe boots, skylights, pitch pockets & walk pads (each)',
        ],
        placeholder: 'e.g. 42,000 SF commercial TPO re-roof, 2 layers 2.6" polyiso + coping cap + 14 RTU curbs',
    },
    {
        id: 'concrete',
        label: 'Concrete & Rebar',
        apiTrade: 'other',
        standard: 'CSI Div 03 · Cubic Yards & Tons',
        headline: 'Slabs, Footings, Edge Formwork, Rebar & Vapor Barrier',
        summary: 'Clean cubic yard pours split by PSI mix design, formwork contact area, and complete #4/#5/#6 rebar tonnage with lap and waste allowances.',
        units: ['CY Concrete', 'SFCA Formwork', 'Tons Rebar', 'SF Mesh / Vapor'],
        items: [
            'Slab-on-grade, elevated decks, thickened edges, strip & spread footings by PSI strength (CY)',
            'Edge forms, stem walls, piers, grade beams, curbs, steps & elevator pit formwork (SFCA / LF)',
            '#4, #5, #6, #8 rebar schedules, dowels, stirrups & WWF welded wire mesh with lap allowance (Tons / SF)',
            '15-mil Stego vapor barrier, rigid under-slab insulation, control joints, saw cuts & anchor bolts',
        ],
        placeholder: 'e.g. 28,000 SF tilt-up warehouse slab, 4,000 PSI, #4 @ 18" OC + thickened edges + dock aprons',
    },
    {
        id: 'electrical',
        label: 'Electrical & Low-Voltage',
        apiTrade: 'other',
        standard: 'CSI Div 26 · Fixture & Conduit Counts',
        headline: 'Lighting Fixtures, Devices, Gear, Feeders & Conduit Runs',
        summary: 'Every luminaire, duplex/GFCI receptacle, data drop, fire alarm device, and feeder run color-coded by circuit type so you audit every floor in 2 minutes.',
        units: ['Each Fixtures', 'Each Devices', 'LF Conduit/Wire', 'Each Panels/Gear'],
        items: [
            'LED troffers, recessed cans, high-bays, exterior wall packs, exit & emergency lights by fixture type (each)',
            'Duplex/GFCI receptacles, dedicated circuits, dimmers, occupancy sensors & disconnect switches (each)',
            'Main switchgear, distribution panels, transformers, ATS & mechanical equipment connections (each)',
            'EMT/PVC/rigid conduit runs, feeder pulls, cable tray & Cat6A low-voltage data drops (LF / each)',
        ],
        placeholder: 'e.g. Retail build-out, full E1–E6 lighting/power/low-voltage count + panel schedule',
    },
    {
        id: 'plumbing',
        label: 'Plumbing & Mechanical',
        apiTrade: 'other',
        standard: 'CSI Div 22/23 · Fixtures & Pipe Runs',
        headline: 'Sanitary Fixtures, Copper/PEX/DWV Piping & HVAC Ductwork',
        summary: 'Complete plumbing and mechanical takeoffs split by pipe size and material (copper, PEX, cast iron, PVC), fixture schedules, valves, and sheet-metal duct runs.',
        units: ['Each Fixtures', 'LF Pipe Runs', 'LB / LF Ductwork', 'Each Valves/Units'],
        items: [
            'Water closets, lavatories, sinks, floor drains, mop basins, grease traps & water heaters (each)',
            'Domestic hot/cold water, sanitary DWV, vent, storm & gas piping measured by diameter (LF)',
            'RTUs, split systems, VAV boxes, exhaust fans, grilles, registers & diffusers (each)',
            'Rectangular/spiral sheet-metal ductwork, flex duct, duct insulation, dampers & refrigerant lines (LB / LF)',
        ],
        placeholder: 'e.g. 24-unit multifamily plumbing rough-in, PEX/PVC runs + fixture schedule from P1.0–P4.0',
    },
    {
        id: 'steel',
        label: 'Structural Steel & Framing',
        apiTrade: 'other',
        standard: 'CSI Div 05/06 · Tons & Board Feet',
        headline: 'W-Beams, HSS Columns, Metal Decking & Wood Framing',
        summary: 'Structural steel W-shapes, HSS columns, bar joists, metal decking, wood stud walls, LVLs, and roof trusses measured cleanly by section size and tonnage.',
        units: ['Tons Steel', 'SF Metal Deck', 'BF / LF Lumber', 'Each Connections'],
        items: [
            'W-beams, HSS columns, channels, angles & plates converted cleanly to US short tons (Tons / LB)',
            'Open-web steel bar joists, metal roof/floor decking, stairs, handrails & misc. metals (SF / LF)',
            '2x4 / 2x6 wood stud walls, plates, headers, LVL/glulam beams, I-joists & roof trusses (LF / each)',
            'OSB/plywood wall & roof sheathing, shear walls, Simpson hold-downs, straps & baseplates',
        ],
        placeholder: 'e.g. 2-story steel frame office, S1.0–S6.0 W-beams, HSS columns, bar joists & B-deck',
    },
    {
        id: 'painting',
        label: 'Painting & Flooring',
        apiTrade: 'other',
        standard: 'CSI Div 09 · Net Wall & Floor SF',
        headline: 'Net Paintable Surfaces, LVP, Carpet Tile, VCT & Epoxy',
        summary: 'Window and door deductions handled accurately, wall heights checked against reflected ceiling plans, and roll/tile waste calculated for commercial flooring.',
        units: ['SF Walls', 'SF Flooring', 'LF Cove Base', 'Each Doors/Frames'],
        items: [
            'Interior/exterior wall & ceiling paint areas with opening deductions and coat specs (SF)',
            'Hollow metal doors/frames, wood doors, railings, bollards, exposed deck & trim (each / LF)',
            'Commercial LVP, carpet tile, sheet vinyl, VCT, ceramic/porcelain tile & epoxy coatings (SF)',
            '4" / 6" rubber cove base, transition strips, stair treads, moisture mitigation & floor prep (LF / SF)',
        ],
        placeholder: 'e.g. 18,000 SF clinic repaint + LVP & carpet tile with 4" cove base from finish schedule',
    },
    {
        id: 'ti',
        label: 'Commercial TI & Build-Outs',
        apiTrade: 'other',
        standard: 'CSI MasterFormat · Multi-Trade',
        headline: 'Storefront Glazing, Doors & Hardware, Millwork & Demo',
        summary: 'Built for commercial GCs and TI subcontractors pricing tight BuildingConnected deadlines — complete CSI division-by-division Excel tabs.',
        units: ['LF Partitions', 'Each Doors/HW', 'SF Finishes', 'LF Millwork'],
        items: [
            'Aluminum storefront glazing, interior glass fronts, sidelights & sliding doors (SF / LF)',
            'Complete door, frame & hardware schedules matched to architectural door tags (each)',
            'Reception desks, breakroom casework, quartz countertops, restrooms & toilet partitions',
            'Selective interior demolition, ceilings, flooring & painting split cleanly by suite/floor',
        ],
        placeholder: 'e.g. 9,500 SF Class-A office TI, glass fronts, doors/hardware + breakroom millwork',
    },
    {
        id: 'other',
        label: 'All Other Trades',
        apiTrade: 'other',
        standard: 'CSI MasterFormat · Custom Imperial',
        headline: 'Masonry/CMU, Sitework, Waterproofing, Glazing & Custom',
        summary: 'If it can be measured from architectural, structural, or civil blueprints, your dedicated estimator measures it in clean US Imperial units.',
        units: ['SF Areas', 'LF Linear', 'CY Volumes', 'Each Counts'],
        items: [
            'CMU blockwork, brick veneer, stone cladding, mortar, grout & masonry rebar (SF / each)',
            'Sitework earthwork cut/fill volumes, asphalt paving, concrete curbing, striping & utilities (CY / SF / LF)',
            'Below-grade waterproofing, air/vapor barriers, EIFS, stucco & ACM facade panels (SF)',
            'Fencing, gates, landscaping, irrigation, signage & specialty Division 10 accessories',
        ],
        placeholder: 'Tell us your trade package, drawings, and bid due date',
    },
];

const COMPARE = [
    { label: 'In-House Estimator', sub: '$85k–$120k/yr + payroll tax + software seats', price: '$8,800/mo', pct: '100%', tone: 'bg-slate-300' },
    { label: 'Ad-Hoc Estimating Bureaus (10 bids)', sub: '$200–$400/bid · 48–72h wait · rotating juniors', price: '$3,000/mo', pct: '36%', tone: 'bg-slate-400' },
    { label: 'Typical Estimating Retainers', sub: '10–15 bids/mo · lock-in contracts · upfront deposit', price: '$1,500–$3,000/mo', pct: '26%', tone: 'bg-slate-500' },
    {
        label: 'Dooza Trade Estimating Desk',
        sub: '1 dedicated human estimator · up to 10 bids · 10h turnaround · $100 penalty guarantee',
        price: '$499/mo',
        pct: '8%',
        tone: 'bg-[#0F766E]',
        highlight: true,
    },
];

const SAMPLES = {
    drywall: {
        title: 'Commercial Drywall & Framing Markup (Highline College Bldg 23, WA)',
        subtitle: 'Sheet A3.01 partition types (LF), net & waste-adjusted gypsum board (SF / 4x12 sheets), studs & track — color-keyed 1:1 to Excel',
        img: '/takeoff/sample-drywall-takeoff.jpg',
        xlsx: '/takeoff/sample-drywall-takeoff.xlsx',
        pdf: '/takeoff/sample-drywall-takeoff-markup.pdf',
        metrics: [
            { k: 'Wall Length', v: '666 LF' },
            { k: 'Net Board', v: '15,536 SF' },
            { k: 'Audit Time', v: '2 mins' },
        ],
    },
    roof: {
        title: 'Commercial Roofing Markup (Leon County TX Roof Improvements)',
        subtitle: 'Sheets R-2.0 & R-2.2 — 7 pitch-adjusted roof planes (Squares), ridge/hip/valley/eave flashings (LF) & waste column',
        img: '/takeoff/sample-roofing-takeoff-probation.jpg',
        xlsx: '/takeoff/sample-roofing-takeoff.xlsx',
        pdf: '/takeoff/sample-roofing-takeoff-markup.pdf',
        metrics: [
            { k: 'Sloped Area', v: '65.4 Sq' },
            { k: 'Roof Planes', v: '7 planes' },
            { k: 'Format', v: '.xlsx + PDF' },
        ],
    },
};

export default function UsTakeoffClient({ monoClass, faqs }) {
    const [activeTradeId, setActiveTradeId] = useState('drywall');
    const [activeSample, setActiveSample] = useState('drywall');
    const [zoomOpen, setZoomOpen] = useState(false);

    // Form state
    const [formTrade, setFormTrade] = useState('drywall');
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
            setError('File is over 25 MB. Paste your BuildingConnected, PlanHub, Dropbox, or Google Drive link below instead.');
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
        fd.set('message', `[US Trade: ${formTradeObj.label}] [24/7 Desk / 10h Turnaround] ${rawMsg}`.trim());
        fd.set('page', typeof window !== 'undefined' ? window.location.pathname : '/takeoff');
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
            fireEvent('takeoff_form_submit', { market: 'US', service: 'us_takeoffs', trade: formTradeObj.label });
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
                    <Link href="/takeoff" className="flex items-center gap-3">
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
                        <a href="#why-499" className="transition hover:text-[#0F172A]">Why $499/mo</a>
                        <a href="#guarantee" className="font-semibold text-[#0F766E] transition hover:text-[#115E59]">$100 Guarantee</a>
                    </nav>

                    <button
                        type="button"
                        onClick={() => jumpToClaim(activeTradeId)}
                        className="cursor-pointer rounded-full bg-[#0F766E] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#115E59] sm:text-[14px]"
                    >
                        1st Job Free ($0)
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
                                Team Available 24/7 · We Always Reply Within 5 Mins · BuildingConnected &amp; PlanHub Ready
                            </div>

                            <h1 className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-tight text-[#0F172A] sm:text-[50px] lg:text-[56px]">
                                Construction Takeoff Service:{' '}
                                <span className="text-[#0F766E]">Finished bids in 10 hours.</span>
                            </h1>

                            <p className="mt-5 max-w-[52ch] text-[18px] leading-relaxed text-slate-600">
                                We work 24/7 with zero breaks — shortest turnaround of finished work, zero backlog. Get your{' '}
                                <strong className="font-semibold text-[#0F172A]">color-coded PDF + editable Excel</strong> back in{' '}
                                <strong className="font-semibold text-[#0F172A]">10 hours</strong>. Check every number first — pay{' '}
                                <strong className="font-semibold text-[#0F172A]">$0 upfront</strong>.
                            </p>

                            {/* Ultra-Skimmable 3-Point Proof List */}
                            <ul className="mt-6 space-y-2.5 text-[15px] text-slate-700">
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/10 text-[12px] font-bold text-[#0F766E]">✓</span>
                                    <span><strong className="text-[#0F172A]">First job completely on us</strong> — any live bid, zero deposit, no card.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/10 text-[12px] font-bold text-[#0F766E]">✓</span>
                                    <span><strong className="text-[#0F172A]">One dedicated human estimator</strong> — learns your waste %, exclusions, and even your future rates.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/15 text-[12px] font-bold text-amber-700">✓</span>
                                    <span><strong className="text-[#0F172A]">100% refund + $100 cash penalty</strong> — paid to you if we miss a measurement.</span>
                                </li>
                            </ul>

                            {/* Primary + Instant Contact Action Buttons */}
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => jumpToClaim(activeTradeId)}
                                    className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0F766E] px-7 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-teal-900/15 transition hover:bg-[#115E59]"
                                >
                                    Upload 1st Plan Free ($0)
                                    <span aria-hidden="true">→</span>
                                </button>
                                <a
                                    href={mailHref}
                                    onClick={() => trackContact('email', 'hero')}
                                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-[14px] font-bold text-[#0F172A] shadow-xs transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                >
                                    ✉ Email hercules@dooza.org
                                </a>
                                <a
                                    href="tel:+18555946841"
                                    onClick={() => trackContact('call', 'hero')}
                                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-[14px] font-bold text-[#0F172A] shadow-xs transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                >
                                    ☎ Call +1 (855) 594-6841
                                </a>
                            </div>

                            {/* Immediate Forward & Text Strip */}
                            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-[13px] text-slate-600 shadow-2xs">
                                <span className="font-semibold text-[#0F172A]">Want to start right now?</span>
                                <span>Forward your BuildingConnected or PlanHub invite, call, or text us — <strong className="text-[#0F172A]">we always reply within 5 minutes</strong>, 24/7.</span>
                                <a href={smsHref} onClick={() => trackContact('sms', 'hero')} className="font-bold text-[#0F766E] underline decoration-teal-300 underline-offset-4 hover:text-[#115E59]">
                                    Text +1 (855) 594-6841 →
                                </a>
                            </div>
                        </div>

                        {/* Right Column (5 cols): Sleek 9:16 Vertical Video Frame */}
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
                                        <p className={`text-[14px] font-bold text-teal-400 ${monoClass}`}>$499/MO</p>
                                        <p className="text-[10px] text-slate-400">Up to 10 Bids</p>
                                    </div>
                                    <div className="px-1">
                                        <p className={`text-[14px] font-bold text-[#F59E0B] ${monoClass}`}>+$100</p>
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
                        <span>BuildingConnected</span>
                        <span>PlanHub</span>
                        <span>Bluebeam Revu</span>
                        <span>PlanSwift</span>
                        <span>Editable Excel (.xlsx)</span>
                        <span className={`rounded-full bg-teal-50 px-3 py-1 text-[12px] font-bold text-[#0F766E] ${monoClass}`}>
                            CSI MasterFormat · Imperial (SF, LF, CY, Squares)
                        </span>
                    </div>
                </div>
            </section>

            {/* SECTION 1: INTERACTIVE TRADE PACKAGES */}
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
                            Clean US Imperial quantities organized by CSI division — never guesswork, never messy spreadsheets. Select your trade below.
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
                                        10-Hour Turnaround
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
                                        US Imperial Output Units
                                    </p>
                                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                                        {activeTrade.units.map((u) => (
                                            <div key={u} className={`rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#0F172A] ${monoClass}`}>
                                                {u}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 rounded-2xl border border-teal-200/80 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">Your pricing stays 100% private</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Every Excel sheet starts with raw quantities + blank unit-price columns. Later, once you trust your estimator, they can remember and pre-fill your own labor &amp; supplier rates too.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => jumpToClaim(activeTrade.id)}
                                    className="mt-6 w-full cursor-pointer rounded-full bg-[#0F766E] px-5 py-3.5 text-[15px] font-bold text-white shadow-sm transition hover:bg-[#115E59]"
                                >
                                    Get 1st {activeTrade.label} Takeoff Free ($0) →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: LIVE VISUAL PROOF (ZOOMABLE US PLANS + 1-CLICK EXCEL DOWNLOAD) */}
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
                                Every line in Excel matches a color highlight on the PDF — impossible to fake, effortless to audit before bid day.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href={sample.xlsx}
                                download
                                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-slate-800"
                            >
                                ↓ Download Sample Excel (.xlsx)
                            </a>
                            <a
                                href={sample.pdf}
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
                                        onClick={() => setActiveSample('drywall')}
                                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                                            activeSample === 'drywall' ? 'bg-[#0F766E] text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        Drywall Markup (WA)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveSample('roof')}
                                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                                            activeSample === 'roof' ? 'bg-[#0F766E] text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        Roofing Markup (TX)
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
                                        <p className="text-[14px] font-bold text-[#0F172A]">1. Editable Excel (.xlsx)</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Unlocked formulas in SF, LF, CY, and Squares — paste straight into your bid sheet or estimating software.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">2. Color-Coded PDF</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            Every wall, roof plane, slab, or fixture highlighted so you spot-check every measurement in 2 minutes.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                                        <p className="text-[14px] font-bold text-[#0F172A]">3. 1-Page RFI &amp; Missing-Items Flag</p>
                                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                                            We flag scale conflicts, addenda changes, and missing specs before bid day so you protect your margin.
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

            {/* SECTION 3: ONE DEDICATED HUMAN ESTIMATOR */}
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
                            No re-explaining your waste % on every bid. Your estimator learns how you build and stays with you job after job.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-[14px] font-bold text-[#0F766E] ${monoClass}`}>01</span>
                            <h3 className="mt-5 text-[18px] font-bold text-[#0F172A]">Scope check in &lt;10 mins</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                                Before measuring a single line, your estimator confirms your CSI trade package, exclusions, waste %, and preferred Excel layout.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-[14px] font-bold text-[#0F766E] ${monoClass}`}>02</span>
                            <h3 className="mt-5 text-[18px] font-bold text-[#0F172A]">Remembers your pricing rules</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                                Start with raw quantities only. Once you trust your estimator, share your labor rates and supplier codes — they&apos;ll remember them for future bids too.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-amber-200 bg-amber-50/50 p-7 shadow-2xs">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F59E0B]/20 text-[14px] font-bold text-amber-800 ${monoClass}`}>03</span>
                            <h3 className="mt-5 text-[18px] font-bold text-[#0F172A]">Zero breaks — we work 24/7</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                                Nights, weekends, and holidays — our desk never shuts down. Send plans anytime and get the <strong className="text-[#0F172A]">shortest turnaround of finished work</strong>: back in <strong className="text-[#0F172A]">10 hours</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: WHY ONLY $499/MO? + $100 PENALTY GUARANTEE */}
            <section id="why-499" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                        {/* Left: Straight Answer to "$499 Skepticism" + Price Anchor */}
                        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#FAF9F7] p-7 sm:p-9 lg:col-span-7">
                            <div>
                                <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                    04 · Honest Pricing
                                </p>
                                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A]">
                                    &ldquo;Why is it $499/mo instead of $3,000/mo?&rdquo;
                                </h2>
                                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                                    Fair question — most contractors get burned by cheap estimating spam. Here is the straight reason our price is 70–83% lower without cutting corners:
                                </p>

                                <ul className="mt-5 space-y-2.5 text-[14px] text-slate-700">
                                    <li className="flex items-start gap-2.5">
                                        <span className="mt-0.5 font-bold text-[#0F766E]">1.</span>
                                        <span><strong className="text-[#0F172A]">Zero downtown office overhead:</strong> you pay for dedicated measuring hours, not fancy office rent or account managers.</span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <span className="mt-0.5 font-bold text-[#0F766E]">2.</span>
                                        <span><strong className="text-[#0F172A]">Quantities-first workflow:</strong> we don&apos;t bill bloated consulting fees — you get clean, audit-ready numbers fast.</span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <span className="mt-0.5 font-bold text-[#0F766E]">3.</span>
                                        <span><strong className="text-[#0F172A]">Direct-to-trade pod model:</strong> capped at 12 active trade desks per estimator pod so every bid hits our 10-hour turnaround without agency markups.</span>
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

                        {/* Right: Ironclad $100 Mistake Penalty Guarantee */}
                        <div id="guarantee" className="flex flex-col justify-between rounded-3xl bg-[#0F172A] p-7 text-white shadow-xl sm:p-9 lg:col-span-5">
                            <div>
                                <span className={`inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F59E0B] ${monoClass}`}>
                                    Ironclad Accuracy Guarantee
                                </span>

                                <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white">
                                    If we make a mistake, we refund your money{' '}
                                    <span className="text-[#F59E0B]">+ pay you $100 in penalty.</span>
                                </h3>

                                <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                                    Spam shops hide behind disclaimers. We put real cash on the line: if you catch a missed measurement or scale error on any takeoff we deliver, we refund that job AND pay you <strong className="text-white">$100 cash penalty</strong> — no arguments.
                                </p>

                                <div className="mt-7 space-y-3">
                                    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
                                        <p className={`text-[15px] font-bold text-teal-400 ${monoClass}`}>$0 UPFRONT FIRST JOB</p>
                                        <p className="mt-1 text-[13px] text-slate-300">
                                            Don&apos;t take our word for it — test us free on a real live bid first.
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
                                        <p className={`text-[15px] font-bold text-[#F59E0B] ${monoClass}`}>24/7 · ZERO BREAKS · 10H TURNAROUND</p>
                                        <p className="mt-1 text-[13px] text-slate-300">
                                            Our estimating desk runs non-stop 365 days a year so you get finished takeoffs fast and never miss a GC bid deadline.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => jumpToClaim(activeTradeId)}
                                className="mt-8 w-full cursor-pointer rounded-full bg-[#F59E0B] px-6 py-4 text-[15px] font-extrabold text-[#0F172A] transition hover:bg-[#FBBF24]"
                            >
                                Test Us Free On Your Next Bid →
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
                                Upload your PDF, paste a BuildingConnected or PlanHub link, or just email / call / text us right now. Our team is available <strong className="text-[#0F172A]">24/7</strong> to talk through your trade and get straight to work.
                            </p>

                            <div className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
                                    <p className={`text-[11px] font-bold uppercase tracking-widest text-[#0F766E] ${monoClass}`}>
                                        Team Available 24/7 — We Always Reply Within 5 Mins
                                    </p>
                                </div>
                                <p className="mt-2 text-[14px] text-slate-600">
                                    Forward your ITB invite or share job details immediately — we always reply within 5 minutes and get straight to work.
                                </p>

                                <div className="mt-4 flex flex-col gap-2.5">
                                    <a
                                        href={mailHref}
                                        onClick={() => trackContact('email', 'desk_card')}
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-[#115E59]"
                                    >
                                        ✉ Email hercules@dooza.org
                                    </a>
                                    <a
                                        href="tel:+18555946841"
                                        onClick={() => trackContact('call', 'desk_card')}
                                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-[14px] font-bold text-[#0F172A] transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                    >
                                        ☎ Call +1 (855) 594-6841
                                    </a>
                                    <a
                                        href={smsHref}
                                        onClick={() => trackContact('sms', 'desk_card')}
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
                                        We&apos;ve assigned your <strong className="text-[#0F172A]">{formTradeObj.label}</strong> package to your dedicated estimator. Expect a quick scope check shortly and your color-coded PDF + editable Excel within <strong className="text-[#0F172A]">10 hours</strong>.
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
                                                Upload Your First Plan Free ($0)
                                            </h3>
                                            <p className="text-[13px] text-slate-500">
                                                No credit card · We always reply within 5 mins · 10-hour turnaround · $100 penalty guarantee
                                            </p>
                                        </div>
                                        <span className={`rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ${monoClass}`}>
                                            24/7 · 10h Turnaround
                                        </span>
                                    </div>

                                    <label className="mt-5 block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 bg-[#FAF9F7] p-5 text-center transition hover:border-[#0F766E] hover:bg-teal-50/30">
                                        <span className="block text-[15px] font-bold text-[#0F172A]">
                                            {file ? `Attached: ${file.name}` : 'Drop Your Blueprint PDF Here (or Click to Browse)'}
                                        </span>
                                        <span className="mt-1 block text-[12px] text-slate-500">
                                            PDF, ZIP, PNG up to 25 MB · Larger BuildingConnected / PlanHub set? Paste the link below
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
                                                placeholder="you@yourcompany.com"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Your Name *
                                            <input
                                                name="name"
                                                required
                                                autoComplete="name"
                                                placeholder="Mike / Sarah"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Cell Phone (For Quick Scope Check)
                                            <input
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="(555) 234-5678"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            Company Name
                                            <input
                                                name="company"
                                                autoComplete="organization"
                                                placeholder="e.g. Summit Drywall LLC"
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>

                                        <label className="text-[13px] font-semibold text-slate-700">
                                            BuildingConnected / PlanHub / Drive Link
                                            <input
                                                name="link"
                                                type="url"
                                                placeholder="https://..."
                                                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                                            />
                                        </label>
                                    </div>

                                    <label className="mt-4 block text-[13px] font-semibold text-slate-700">
                                        Scope Notes, Waste % or Bid Due Date (Optional)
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
                                        $0 upfront · No card required · Backed by our 100% Refund + $100 Penalty Guarantee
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
                        <span className="font-semibold text-slate-700">Explore trade pages:</span>
                        <Link href="/takeoff/drywall" className="underline hover:text-[#0F766E]">Drywall</Link>
                        <Link href="/takeoff/roofing" className="underline hover:text-[#0F766E]">Roofing</Link>
                        <Link href="/takeoff/electrical" className="underline hover:text-[#0F766E]">Electrical</Link>
                        <Link href="/takeoff/concrete" className="underline hover:text-[#0F766E]">Concrete</Link>
                        <Link href="/takeoff/cost" className="underline hover:text-[#0F766E]">Takeoff Cost</Link>
                        <Link href="/takeoff/audit" className="underline hover:text-[#0F766E]">Free 2–4h Audit</Link>
                        <Link href="/takeoff/example" className="underline hover:text-[#0F766E]">More Samples</Link>
                        <Link href="/blog/construction-takeoff-service-open-christmas-holidays" className="underline hover:text-[#0F766E]">Open 24/7 on Christmas</Link>
                        <Link href="/blog/bluebeam-vs-planswift-vs-outsourced-takeoffs-2026" className="underline hover:text-[#0F766E]">Bluebeam vs. PlanSwift</Link>
                        <Link href="/blog/planswift-alternatives-2026" className="underline hover:text-[#0F766E]">PlanSwift Alternatives</Link>
                        <Link href="/blog/bluebeam-revu-alternatives-2026" className="underline hover:text-[#0F766E]">Bluebeam Alternatives</Link>
                        <Link href="/blog/stack-vs-on-screen-takeoff-vs-outsourced-takeoffs-2026" className="underline hover:text-[#0F766E]">STACK vs. OST</Link>
                        <Link href="/blog/stack-takeoff-alternatives-2026" className="underline hover:text-[#0F766E]">STACK Alternatives</Link>
                        <Link href="/blog/on-screen-takeoff-alternatives-2026" className="underline hover:text-[#0F766E]">OST Alternatives</Link>
                        <Link href="/blog/kreo-takeoff-alternatives-2026" className="underline hover:text-[#0F766E]">Kreo Alternatives</Link>
                        <Link href="/blog/procore-estimating-alternatives-2026" className="underline hover:text-[#0F766E]">Procore Estimating Alternatives</Link>
                        <Link href="/blog/bobyard-alternatives-2026" className="underline hover:text-[#0F766E]">Bobyard Alternatives</Link>
                        <Link href="/blog/square-takeoff-alternatives-2026" className="underline hover:text-[#0F766E]">Square Takeoff Alternatives</Link>
                        <Link href="/blog/planhub-alternatives-2026" className="underline hover:text-[#0F766E]">PlanHub Alternatives</Link>
                        <Link href="/blog/takeoff-monkey-alternatives-2026" className="underline hover:text-[#0F766E]">Takeoff Monkey Alternatives</Link>
                        <Link href="/free-takeoff-tool" className="underline hover:text-[#0F766E]">Free PDF Tool</Link>
                        <Link href="/takeoff/templates" className="underline hover:text-[#0F766E]">Free BoQ Templates</Link>
                        <Link href="/takeoff/au" className="underline hover:text-[#0F766E]">Australia Desk</Link>
                        <Link href="/takeoff/uk" className="underline hover:text-[#0F766E]">UK Desk (£399/mo)</Link>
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
