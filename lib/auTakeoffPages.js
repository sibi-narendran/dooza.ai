// Buyer-voice grounded Australian trade takeoff pages (/takeoff/au/<slug>)
// Unified offer: $0 first live takeoff (10h, no card), $499/mo flat up to 10 jobs/mo,
// 24/7 open through Christmas & New Year, 100% refund + $100 accuracy penalty guarantee.

export const AU_TAKEOFF_PRICE_ROWS = [
    ['First live tender takeoff (any size, metric PDF + Excel BOQ)', '$0 upfront (completely free, no card)'],
    ['Dedicated Trade Estimating Desk (up to 10 jobs/month, month-to-month)', '$499/mo flat · cancel anytime'],
    ['Turnaround time (including nights, weekends & Dec–Jan Christmas shutdown)', '10 hours · 24/7, 365 days'],
    ['Accuracy & scale-error protection', '100% refund + $100 cash penalty'],
    ['Pricing & margin privacy', 'Raw metric quantities only — you keep your rates'],
];

export const AU_TAKEOFF_PAGES = {
    'gyprock-ceilings': {
        slug: 'gyprock-ceilings',
        path: '/takeoff/au/gyprock-ceilings',
        usPath: '/takeoff/drywall',
        label: 'Gyprock & Ceilings',
        standard: 'NATSPEC · ANZSMM · Metric m² & lm',
        title: 'AU Gyprock & Ceilings Takeoff | 10-Hr Metric BOQ | Dooza',
        description: 'Outsourced Gyprock plasterboard, Rondo steel stud framing & acoustic ceiling takeoffs for Australian subbies. Metric m²/lm Excel BOQ + marked PDF in 10h. First job $0.',
        h1: 'Gyprock, Plasterboard & Rondo Ceiling Takeoffs for Australian Subbies',
        lead: 'Stop counting wall types and reflected ceiling plans at 11 PM before an EstimateOne tender closes. Send your architectural PDFs anytime — even through the Dec–Jan Christmas shutdown — and get colour-coded markups plus an unlocked metric Excel BOQ (m² and lm) back in 10 hours. Your first live tender is completely free ($0 upfront).',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian metric takeoff markup sample showing measured trade zones',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Board & lining split', '10mm / 13mm Standard, Aquachek, Soundchek, FRL (m²)'],
            ['Framing & ceilings', '64mm / 92mm stud & track, Rondo grids, bulkheads (lm / m²)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + EstimateOne / Buildxact Excel'],
        ],
        bullets: [
            '10mm & 13mm standard Gyprock, Aquachek wet-area, Soundchek acoustic, and FRL fire-rated partitions split by wall type (m²)',
            '64mm, 76mm & 92mm steel stud and track wall framing broken down by ceiling height and acoustic/fire spec (lm)',
            'Rondo suspended ceiling grids, furring channels, acoustic mineral-fibre tiles, and thermal/acoustic insulation batts (m²)',
            'Shadowline trims, P50/P25 angles, cornice, control joints, pelmets, and feature bulkheads (lm / each)',
            'Wall-height and partition-schedule cross-checks flagging missing FRL details or unscaled sheets on a 1-page RFI notes tab',
            'Unlocked Excel BOQ formatted cleanly for EstimateOne, Buildxact, RIB CostX, or Buildsoft Cubit — zero locked formulas',
        ],
        sections: [
            [
                'Why Australian plastering and ceiling subbies outsource counts (and keep their rates private)',
                'Commercial fit-out and residential tenders on EstimateOne often drop 40+ architectural sheets with three addenda and a Friday 2 PM close. Running every partition wall type, wet-area lining, and Rondo bulkhead yourself eats your nights — and hiring a full-time junior estimator in Sydney, Melbourne, or Brisbane costs $85,000–$110,000+ plus super before software licences. With Dooza, one dedicated human estimator measures raw metric quantities (m², lm, sheet counts with your chosen waste %) and never needs your labour rates or CSR/Boral supplier discounts.',
            ],
            [
                'Built for NATSPEC wall schedules, reflected ceiling plans, and Dec–Jan shutdown tenders',
                'Generic AI takeoff apps routinely confuse 2,700mm and 3,600mm partition heights or miss fire-rated shaft walls buried in the door and wall legend. Every Dooza takeoff is verified by a dedicated human estimator who checks the architectural floor plans against the RCP and wall-type schedule, marks every wall type in a distinct colour on your PDF, and flags every scope gap in plain English. Unlike local estimating bureaus that shut down from mid-December to mid-January, our desk runs 24/7 with zero holiday rush fees.',
            ],
        ],
        faq: [
            [
                'What units and board types do you include in an Australian Gyprock takeoff?',
                'Everything is measured in Australian metric units (m² for linings, insulation, and ceiling grids; lm for steel stud/track, cornice, shadowline, and bulkheads; each for access panels and penetrations). We separate 10mm/13mm standard board, Aquachek/wet-area, Soundchek/acoustic, Impactchek, and FRL fire-rated systems straight from the wall-type legend.',
            ],
            [
                'Can I import your Excel BOQ straight into EstimateOne, Buildxact, CostX, or Cubit?',
                'Yes. You receive an unlocked .xlsx workbook grouped by floor, zone, and ANZSMM/NATSPEC trade heading so you can drop your own supply-and-install rates straight in or paste cleanly into EstimateOne, Buildxact, RIB CostX, or Buildsoft Cubit.',
            ],
            [
                'Do I have to share my plastering labour rates or supplier pricing?',
                'No. Start with raw metric quantities only so your margins stay 100% private. Once you trust your dedicated estimator, you can optionally share your preferred waste % or supplier codes and they will remember them for future jobs.',
            ],
            [
                'How does the $0 first takeoff and $100 mistake penalty guarantee work?',
                'Send any live EstimateOne tender or past job — completely free ($0 upfront, no credit card) — and inspect the colour-coded PDF and Excel BOQ in 10 hours. After that, our flat desk is $499/mo for up to 10 jobs/month, cancel anytime. If you catch a missed measurement or scale error on any paid job, we refund 100% of that job and pay you $100 cash.',
            ],
            [
                'Are you open during the Australian Christmas and New Year shutdown?',
                'Yes. We operate 24/7, 365 days a year — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day — with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
    'colorbond-roofing': {
        slug: 'colorbond-roofing',
        path: '/takeoff/au/colorbond-roofing',
        usPath: '/takeoff/roofing',
        label: 'Colorbond & Roofing',
        standard: 'AS 1562 · Pitch-Adjusted Metric m² & lm',
        title: 'AU Colorbond & Metal Roofing Takeoff | 10-Hr BOQ | Dooza',
        description: 'Pitch-adjusted Colorbond roofing, Klip-Lok, Trimdek, flashing & gutter takeoffs for Australian roofers. Metric m²/lm Excel + marked PDF in 10h. First job $0.',
        h1: 'Colorbond & Metal Roofing Takeoffs for Australian Roofers',
        lead: 'Flat-plan roof measurements cost metal roofers thousands on steep pitches and complex commercial box-gutter runs. Send your roof plans and elevations anytime — 24/7 including Christmas & New Year — and get true pitch-adjusted Colorbond sheeting (m²), full flashing schedules (lm), and colour-coded PDF overlays back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-roof-markup.webp',
        sampleAlt: 'Colour-coded Australian metal roofing takeoff markup sample showing measured roof planes and ridges',
        sampleLabel: 'AU Roof Markup Sample · WA-10-2026',
        sampleRows: [
            ['True pitch-adjusted sheeting', 'Trimdek, Klip-Lok 700, Custom Orb + waste % (m²)'],
            ['Flashings & rainwater goods', 'Ridge, valley, barge, parapet, box gutters, downpipes (lm)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + EstimateOne / Buildxact Excel'],
        ],
        bullets: [
            'True pitch-adjusted Colorbond Trimdek, Klip-Lok 700, Custom Orb, and metal wall cladding with sheet-length waste allowance (m²)',
            'Full linear-metre flashing schedule: ridge capping, hips, valley trays, barge cappings, apron, and parapet flashings split by girth (lm)',
            'Box gutters, eaves gutters, sumps, overflows, rainwater heads, and round/rectangular downpipes (lm / each)',
            'Anticon roofing blanket, sarking, safety mesh, translucent sheeting, skylights, whirlybirds, and dektite penetrations',
            'Elevation cross-checks verifying every roof pitch (never guessing flat 2D areas) with any missing pitches flagged on the RFI tab',
            'Unlocked metric Excel BOQ ready for Lysaght, Stramit, Metroll, EstimateOne, Buildxact, or Buildsoft Cubit',
        ],
        sections: [
            [
                'True pitch-adjusted areas — never flat 2D guesses',
                'Most automated roofing tools and rushed offshore bureaus measure flat plan area and forget to apply the pitch multiplier from the architectural elevations, or miss the extra girth on commercial parapet cappings and box-gutter sumps. Our dedicated human estimator cross-checks the roof plan against every elevation and section, applies the exact pitch factor to each plane, and colour-codes every roof plane and linear flashing run on the PDF so you can audit the whole job in 2 minutes.',
            ],
            [
                'Flat $499/mo for up to 10 tenders — zero per-job bureau surprises',
                'Australian estimating bureaus routinely quote $300–$800+ per commercial re-roof or warehouse tender, which makes it painful to price competitive EstimateOne bids where you only win 1 in 5. After your completely free ($0 upfront) first live takeoff, Dooza is a flat $499/month for up to 10 jobs/month, month-to-month, backed by our 100% refund + $100 accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you apply pitch factors from the elevations for Colorbond sheeting?',
                'Yes. Every sloped plane is pitch-adjusted using the exact roof pitch shown on the architectural elevations and sections. If a pitch is missing on the drawings, we state the assumed pitch clearly on both the marked-up PDF and the Excel assumptions tab.',
            ],
            [
                'Do you separate flashings, box gutters, and Anticon blanket?',
                'Yes. Ridge, hip, valley, barge, apron, and parapet flashings are measured separately in linear metres (lm), along with eaves/box gutters, rainwater heads, downpipes, Anticon blanket, safety mesh, and roof penetrations.',
            ],
            [
                'Can I test you on a live EstimateOne roofing tender for free?',
                'Yes. Your first live takeoff is $0 upfront with zero credit card required. Email your PDF drawings or tender link to hercules@dooza.org and receive your colour-coded PDF markup and metric Excel BOQ within 10 hours.',
            ],
            [
                'Will my Lysaght/Stramit supplier rates or labour margins stay private?',
                '100%. We deliver clean metric quantities only — you apply your own material and install rates inside the unlocked Excel workbook.',
            ],
            [
                'Do you close over the Australian Christmas and New Year break?',
                'Never. Our estimating desk runs 24/7, 365 days a year with 10-hour turnaround right through Christmas Eve, Christmas Day, Boxing Day, and New Year.',
            ],
        ],
    },
    'concrete-formwork': {
        slug: 'concrete-formwork',
        path: '/takeoff/au/concrete-formwork',
        usPath: '/takeoff/concrete',
        label: 'Concreting & Formwork',
        standard: 'AS 3600 · Metric m³, m² & Tonnes',
        title: 'AU Concrete, Formwork & Rio Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced concreting, formwork & reinforcing steel (SL82/SL92 mesh, N12/N16 bar) takeoffs for Australian subbies. Metric m³/t Excel + marked PDF in 10h. First job $0.',
        h1: 'Concreting, Formwork & Rio Takeoffs for Australian Subbies',
        lead: 'Missing one slab thickening, rebated edge, or SL92 top-and-bottom mesh layer can wipe out your margin on a commercial pour. Send your structural and civil PDFs anytime — 24/7 with zero Christmas shutdown — and get clean cubic metre pours by MPa grade, formwork areas, and mesh/bar schedules back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian concrete and structural metric takeoff markup sample',
        sampleLabel: 'AU Structural Metric Sample · WA-10-2026',
        sampleRows: [
            ['Concrete volumes by grade', 'Slab-on-ground, footings, thickenings, 25/32/40 MPa (m³)'],
            ['Formwork & reinforcement', 'Edge boards (m²/lm), SL72–SL102 mesh, N12–N20 bar (t)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + EstimateOne / Buildxact Excel'],
        ],
        bullets: [
            'Slab-on-ground, suspended slabs, thickenings, edge beams, strip & pad footings, piers, and hobs split cleanly by MPa strength (m³)',
            'Edge formwork, step-downs, rebated edges, plinths, stairs, and soffit formwork measured in m² and linear metres',
            'SL72, SL82, SL92, SL102 square & trench mesh converted to sheet counts with standard lap and waste allowances',
            'N12, N16, N20, N24 deformed bar schedules, ligatures, dowels, starter bars, and bar chairs converted to kg / tonnes',
            'Waffle pods, void formers, 200um vapour barrier, expansion joints, saw cuts, and surface finish areas (trowel/broom/burnished)',
            'Structural-vs-architectural cross-checks flagging conflicting slab depths or missing footing details on a 1-page RFI sheet',
        ],
        sections: [
            [
                'Concrete volumes, formwork, and rio split the way you actually order',
                'Australian concreters do not price concrete as one blended lump sum — you order 25MPa, 32MPa, and 40MPa loads by the cubic metre, buy SL82/SL92 mesh by the sheet, and price N12/N16 rio by the tonne. Our dedicated human estimator breaks every element down by structural drawing reference so you can send the quantities straight to your batching plant and steel supplier without re-keying a single cell.',
            ],
            [
                'Zero risk on your first tender + $100 accuracy penalty guarantee',
                'Test our desk on a live commercial slab, warehouse tilt-panel, or townhouse footing package completely free ($0 upfront, no card). You get colour-coded PDF overlays and an unlocked metric Excel BOQ in 10 hours. Stay on our $499/month flat desk (up to 10 jobs/month, cancel anytime) backed by our 100% refund + $100 cash mistake penalty.',
            ],
        ],
        faq: [
            [
                'Do you separate concrete volumes by MPa grade and element type?',
                'Yes. Every pour is split by MPa strength (25MPa, 32MPa, 40MPa, etc.) and element (slabs, thickenings, strip/pad footings, piers, hobs, ramps) in cubic metres (m³), with optional waste allowance shown in a separate editable column.',
            ],
            [
                'Do you include lap allowances on SL82/SL92 mesh and N12/N16 bar?',
                'Yes. Mesh is converted to standard Australian sheet counts (6.0m x 2.4m) with clear lap and waste factors, and deformed bar is scheduled by diameter in linear metres and converted to kg / tonnes.',
            ],
            [
                'Can I use your Excel BOQ in Buildxact, CostX, Cubit, or EstimateOne?',
                'Yes. Every workbook is 100% unlocked .xlsx with ANZSMM/NATSPEC-friendly groupings so you can drop in your own pump, pour, and labour rates immediately.',
            ],
            [
                'What if the structural drawings are missing a footing depth or bar spacing?',
                'We never silently guess. Every missing detail or conflict between the structural and architectural sets is highlighted on the marked-up PDF and listed on a 1-page RFI & Assumptions tab.',
            ],
            [
                'How fast is turnaround and are you open over Christmas?',
                '10 hours, 24/7, 365 days a year — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day — with zero holiday surcharges.',
            ],
        ],
    },
    'electrical': {
        slug: 'electrical',
        path: '/takeoff/au/electrical',
        usPath: '/takeoff/electrical',
        label: 'Electrical & Comms',
        standard: 'AS/NZS 3000 · Point Counts & Linear Runs',
        title: 'AU Commercial Electrical Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced commercial electrical, lighting, GPO, switchboard & cable tray takeoffs for Australian sparkies. Colour-coded PDF + metric Excel BOQ in 10h. First job $0.',
        h1: 'Commercial Electrical & Comms Takeoffs for Australian Sparkies',
        lead: 'Counting hundreds of LED troffers, double GPOs, Cat6A outlets, and sub-main tray runs across a 30-sheet tender set takes hours you do not have after a full day on site. Send your electrical and comms PDFs anytime — 24/7 including Christmas & New Year — and get symbol-by-symbol counts, linear conduit/tray runs (lm), and colour-coded PDF overlays back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian commercial electrical and trade takeoff markup sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Fixtures & accessories', 'LED luminaires, exit/emergency, GPOs, switches, data (each)'],
            ['Distribution & containment', 'MSBs, DBs, isolators, cable tray, ladder & conduit (each / lm)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + Simpro / EstimateOne Excel'],
        ],
        bullets: [
            'LED troffers, downlights, high-bays, battens, exterior floods, and emergency/exit luminaires counted strictly by luminaire legend code (each)',
            'Single & double GPOs, weatherproof IP66 outlets, ceiling outlets, switches, dimmers, occupancy sensors, and mechanical isolators (each)',
            'Main switchboards (MSB), distribution boards (DB), sub-boards, metering, surge protection, and EV charger circuits',
            'Cable tray, cable ladder, catenary wire, trunking, underground trenching/conduit runs, and sub-main feeder lengths in metric linear metres (lm)',
            'Cat6/Cat6A data outlets, WAP points, comms racks, CCTV cameras, access control readers, and dry-fire / EWIS device counts',
            'Unlocked multi-tab Excel BOQ split by floor, tenancy, and circuit type — ready for Simpro, EstimateOne, Buildxact, or Cubit',
        ],
        sections: [
            [
                'Every symbol colour-coded so you audit a 30-page tender in 2 minutes',
                'The #1 reason electrical contractors hesitate to outsource takeoffs is trust: if an estimator misses 14 emergency spitfires or misreads a luminaire legend, you eat the cost on site. That is why every Dooza electrical takeoff ships with colour-coded PDF overlays showing every single counted symbol stamped on the drawing, plus an unlocked Excel schedule matched to the exact luminaire and legend codes.',
            ],
            [
                'Keep your wholesaler buy prices and labour units 100% private',
                'We count clean point quantities and metric containment runs — we never need your Rexel, Lawrence & Hanson, or Middys buy rates or your labour units. Test us completely free ($0 upfront) on your next live commercial fit-out, medical centre, warehouse, or multi-res tender. After that, our flat desk is $499/month for up to 10 jobs/month, backed by our 100% refund + $100 accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you count fixtures strictly by the electrical legend codes (e.g. L1, L2, EX1)?',
                'Yes. Every luminaire, GPO, switch, data outlet, and security device is counted by its exact drawing legend code and split by floor/zone in an unlocked Excel workbook.',
            ],
            [
                'Do you measure cable tray, ladder, and sub-main runs in metric linear metres?',
                'Yes. Horizontal containment runs (cable tray, ladder, ducting, underground conduits) are scaled in linear metres (lm) from the drawings, with vertical drops clearly noted on the assumptions tab.',
            ],
            [
                'Can I import the Excel BOQ into Simpro, EstimateOne, Buildxact, or Cubit?',
                'Yes. The workbook is clean, unlocked .xlsx grouped by lighting, power, comms/data, distribution, and containment so you can drop in your own wholesaler material rates and labour units in minutes.',
            ],
            [
                'What happens if you miss a symbol or scale a sheet wrong?',
                'Every paid job is backed by our 100% Refund + $100 Cash Accuracy Penalty Guarantee. If you catch a missed count or scale error, we refund that job completely and pay you $100 cash.',
            ],
            [
                'Are you open nights, weekends, and through the Australian Christmas shutdown?',
                'Yes. Our estimating desk operates 24/7, 365 days a year with 10-hour turnaround — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day.',
            ],
        ],
    },
};
