// Dual-ring SVG + CSS turbine pipeline for /takeoff* (no ALL-CAPS eyebrows, Dooza v3 palette).
export default function TakeoffTurbine({ trade = 'construction' }) {
    const label = trade === 'construction' ? 'construction' : trade;
    return (
        <section aria-label="How Dooza processes your blueprint plans" className="bg-[#EEF3F1] py-12 sm:py-16">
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
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between pb-6">
                    <h2 className="text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">From raw {label} plans to bid-ready numbers</h2>
                    <p className="text-[15px] text-[#4B5567]">AI extraction paired with human-expert QA</p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#D5E0DC] bg-white p-4 sm:p-8">
                    <svg viewBox="0 0 760 220" className="h-auto w-full" role="img" aria-label="Animated pipeline turning raw blueprint PDFs through an AI and human QA turbine into Excel quantities and marked-up PDFs">
                        <defs>
                            <radialGradient id="dt-core-glow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#0F766E" stopOpacity="0.18" />
                                <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
                            </radialGradient>
                        </defs>

                        <path d="M 185 45 C 260 45, 275 110, 326 110" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
                        <path d="M 185 110 L 326 110" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
                        <path d="M 185 175 C 260 175, 275 110, 326 110" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />

                        <path d="M 185 45 C 260 45, 275 110, 326 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow" />
                        <path d="M 185 110 L 326 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow" />
                        <path d="M 185 175 C 260 175, 275 110, 326 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow" />

                        <path d="M 434 110 C 485 110, 500 45, 575 45" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
                        <path d="M 434 110 L 575 110" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
                        <path d="M 434 110 C 485 110, 500 175, 575 175" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />

                        <path d="M 434 110 C 485 110, 500 45, 575 45" fill="none" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" className="dt-flow-out" />
                        <path d="M 434 110 L 575 110" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" className="dt-flow-out" />
                        <path d="M 434 110 C 485 110, 500 175, 575 175" fill="none" stroke="#14213D" strokeWidth="2.5" strokeLinecap="round" className="dt-flow-out" />

                        <g>
                            <rect x="14" y="25" width="171" height="40" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                            <circle cx="32" cy="45" r="5" fill="#0F766E" className="dt-pulse" />
                            <text x="46" y="50" fill="#14213D" fontSize="13" fontWeight="600">Blueprint PDF</text>

                            <rect x="14" y="90" width="171" height="40" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                            <circle cx="32" cy="110" r="5" fill="#0F766E" className="dt-pulse" />
                            <text x="46" y="115" fill="#14213D" fontSize="13" fontWeight="600">Plan Room Link</text>

                            <rect x="14" y="155" width="171" height="40" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                            <circle cx="32" cy="175" r="5" fill="#0F766E" className="dt-pulse" />
                            <text x="46" y="180" fill="#14213D" fontSize="13" fontWeight="600">Addenda &amp; Specs</text>
                        </g>

                        <circle cx="380" cy="110" r="76" fill="url(#dt-core-glow)" />
                        <circle cx="380" cy="110" r="56" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

                        <g className="dt-cw">
                            <circle cx="380" cy="110" r="48" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeDasharray="16 8 6 8" strokeLinecap="round" />
                            <line x1="380" y1="62" x2="380" y2="74" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                            <line x1="380" y1="146" x2="380" y2="158" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                            <line x1="332" y1="110" x2="344" y2="110" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                            <line x1="416" y1="110" x2="428" y2="110" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
                        </g>

                        <g className="dt-ccw">
                            <circle cx="380" cy="110" r="33" fill="none" stroke="#F2B53A" strokeWidth="3.5" strokeDasharray="12 7" strokeLinecap="round" />
                            <line x1="356" y1="86" x2="364" y2="94" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="396" y1="126" x2="404" y2="134" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="404" y1="86" x2="396" y2="94" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="364" y1="126" x2="356" y2="134" stroke="#F2B53A" strokeWidth="2.5" strokeLinecap="round" />
                        </g>

                        <circle cx="380" cy="110" r="22" fill="#14213D" />
                        <text x="380" y="107" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">AI + QA</text>
                        <text x="380" y="119" textAnchor="middle" fill="#F2B53A" fontSize="8.5" fontWeight="700">EXPERTS</text>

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
                </div>
            </div>
        </section>
    );
}
