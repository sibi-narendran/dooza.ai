// Pure SVG + CSS turbine pipeline animation for /takeoff* (inspired by Sibi 2026-11-25 X link).
// Palette: #14213D ink, #0F766E teal (AI), #F2B53A amber (human experts), #EEF3F1 sage wash.

export default function TakeoffTurbine({ trade = 'construction' }) {
    return (
        <section aria-label="How Dooza processes your blueprint plans" className="mt-8 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#EEF3F1] p-5 sm:p-6">
            <style>{`
                @keyframes dt-spin-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes dt-spin-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
                @keyframes dt-flow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
                @keyframes dt-pulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
                .dt-cw { transform-box: fill-box; transform-origin: center; animation: dt-spin-cw 11s linear infinite; }
                .dt-ccw { transform-box: fill-box; transform-origin: center; animation: dt-spin-ccw 7s linear infinite; }
                .dt-flow { stroke-dasharray: 6 10; animation: dt-flow 1.4s linear infinite; }
                .dt-flow-out { stroke-dasharray: 6 10; animation: dt-flow 1.1s linear infinite; }
                .dt-pulse { animation: dt-pulse 2.2s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .dt-cw, .dt-ccw, .dt-flow, .dt-flow-out, .dt-pulse { animation: none; }
                }
            `}</style>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <p className="text-[13px] font-semibold tracking-wide text-[#0F766E]">LIVE PIPELINE · {trade.toUpperCase()} PLANS TO FINISHED BID</p>
                <p className="text-[12px] text-[#4B5567]">AI extraction + human-expert QA</p>
            </div>
            <svg viewBox="0 0 760 220" className="h-auto w-full" role="img" aria-label="Animated pipeline turning raw blueprint PDFs through an AI and human QA turbine into Excel quantities and marked-up PDFs">
                <defs>
                    <radialGradient id="dt-core-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#0F766E" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Input flow paths */}
                <path d="M 185 45 C 260 45, 275 110, 326 110" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
                <path d="M 185 110 L 326 110" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
                <path d="M 185 175 C 260 175, 275 110, 326 110" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />

                <path d="M 185 45 C 260 45, 275 110, 326 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow" />
                <path d="M 185 110 L 326 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow" />
                <path d="M 185 175 C 260 175, 275 110, 326 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow" />

                {/* Output flow paths */}
                <path d="M 434 110 C 485 110, 500 45, 575 45" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
                <path d="M 434 110 L 575 110" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
                <path d="M 434 110 C 485 110, 500 175, 575 175" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />

                <path d="M 434 110 C 485 110, 500 45, 575 45" fill="none" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" className="dt-flow-out" />
                <path d="M 434 110 L 575 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow-out" />
                <path d="M 434 110 C 485 110, 500 175, 575 175" fill="none" stroke="#14213D" strokeWidth="2.5" strokeLinecap="round" className="dt-flow-out" />

                {/* Left Input Nodes */}
                <g>
                    <rect x="14" y="25" width="171" height="40" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="32" cy="45" r="5" fill="#0F766E" className="dt-pulse" />
                    <text x="46" y="50" fill="#14213D" fontSize="13" fontWeight="600">Blueprint PDF</text>

                    <rect x="14" y="90" width="171" height="40" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="32" cy="110" r="5" fill="#0F766E" className="dt-pulse" />
                    <text x="46" y="115" fill="#14213D" fontSize="13" fontWeight="600">Plan Room Link</text>

                    <rect x="14" y="155" width="171" height="40" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="32" cy="175" r="5" fill="#0F766E" className="dt-pulse" />
                    <text x="46" y="180" fill="#14213D" fontSize="13" fontWeight="600">Addenda &amp; Specs</text>
                </g>

                {/* Center Turbine */}
                <circle cx="380" cy="110" r="76" fill="url(#dt-core-glow)" />
                <circle cx="380" cy="110" r="56" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

                {/* Outer AI Rotor (Teal) */}
                <g className="dt-cw">
                    <circle cx="380" cy="110" r="48" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeDasharray="16 8 6 8" strokeLinecap="round" />
                    <line x1="380" y1="62" x2="380" y2="74" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                    <line x1="380" y1="146" x2="380" y2="158" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                    <line x1="332" y1="110" x2="344" y2="110" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                    <line x1="416" y1="110" x2="428" y2="110" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Inner Human QA Rotor (Amber) */}
                <g className="dt-ccw">
                    <circle cx="380" cy="110" r="33" fill="none" stroke="#F2B53A" strokeWidth="3.5" strokeDasharray="12 7" strokeLinecap="round" />
                    <line x1="356" y1="86" x2="364" y2="94" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="396" y1="126" x2="404" y2="134" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="404" y1="86" x2="396" y2="94" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="364" y1="126" x2="356" y2="134" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                </g>

                {/* Core Hub */}
                <circle cx="380" cy="110" r="22" fill="#14213D" />
                <text x="380" y="107" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">AI + QA</text>
                <text x="380" y="119" textAnchor="middle" fill="#F2B53A" fontSize="8.5" fontWeight="700">ENGINE</text>

                {/* Right Output Nodes */}
                <g>
                    <rect x="575" y="25" width="171" height="40" rx="10" fill="#14213D" />
                    <circle cx="593" cy="45" r="5" fill="#F2B53A" />
                    <text x="607" y="50" fill="#FFFFFF" fontSize="13" fontWeight="600">Excel Quantities</text>

                    <rect x="575" y="90" width="171" height="40" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
                    <circle cx="593" cy="110" r="5" fill="#0F766E" />
                    <text x="607" y="115" fill="#14213D" fontSize="13" fontWeight="600">Marked-Up PDF</text>

                    <rect x="575" y="155" width="171" height="40" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="593" cy="175" r="5" fill="#14213D" />
                    <text x="607" y="180" fill="#14213D" fontSize="13" fontWeight="600">Bid-Ready in 48h</text>
                </g>
            </svg>
        </section>
    );
}
