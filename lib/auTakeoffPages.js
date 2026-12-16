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
        ukPath: '/takeoff/uk/drywall',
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
        ukPath: '/takeoff/uk/roofing',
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
        ukPath: '/takeoff/uk/concrete-groundworks',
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
        ukPath: '/takeoff/uk/electrical',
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
    'plumbing-hydraulics': {
        slug: 'plumbing-hydraulics',
        path: '/takeoff/au/plumbing-hydraulics',
        usPath: '/takeoff/plumbing',
        ukPath: '/takeoff/uk/plumbing-mechanical',
        label: 'Plumbing & Hydraulics',
        standard: 'AS/NZS 3500 · Fixture Counts & Metric Pipe Runs',
        title: 'AU Plumbing & Hydraulics Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced commercial plumbing, hydraulic, DWV, stormwater & fire services takeoffs for Australian plumbers. Metric lm/each Excel BOQ + marked PDF in 10h. First job $0.',
        h1: 'Plumbing & Hydraulic Services Takeoffs for Australian Subbies',
        lead: 'Tracing cold/hot water mains, uPVC DWV stacks, stormwater pits, and fixture schedules across 25 hydraulic sheets eats your whole weekend before an EstimateOne close. Send your hydraulic PDFs anytime — 24/7 including the Dec–Jan Christmas shutdown — and get colour-coded PDF overlays plus an unlocked metric Excel BOQ (lm and each) back in 10 hours. First live tender $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian commercial plumbing and hydraulic metric takeoff sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Pipework by system & DN', 'Copper / PEX hot-cold, uPVC DWV, HDPE stormwater (lm)'],
            ['Fixtures & plant', 'Basins, WCs, urinals, TMVs, RPZs, pumps, grease traps (each)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + Simpro / EstimateOne Excel'],
        ],
        bullets: [
            'Hot, cold, and warm water pipe runs measured by diameter (DN15–DN100) and material (copper, PEX/Rehau, insulated lag) in linear metres (lm)',
            'Sanitary DWV uPVC pipework, floor wastes, inspection openings, grease arrestors, and stack risers split by floor and zone (lm / each)',
            'Stormwater drainage, downpipe connections, grated trench drains, junction pits, rainwater tanks, and OSD detention systems',
            'Sanitary fixture and tapware schedules (WCs, basins, sinks, cleaners troughs, TMVs, RPZ backflow devices, boiling/chilled units) counted by legend code',
            'Fire hose reels, hydrants, booster assemblies, and gas reticulation pipe runs separated cleanly onto their own tabs',
            'Unlocked metric Excel BOQ ready for Simpro, EstimateOne, Buildxact, RIB CostX, or Buildsoft Cubit — zero locked formulas',
        ],
        sections: [
            [
                'Every DN pipe run and fixture colour-coded for a 2-minute audit',
                'Hydraulic tenders on EstimateOne punish missed risers, uncounted TMVs, or mixed-up DN50 and DN100 DWV runs. Our dedicated human estimator traces every service in a distinct colour on your PDF — blue for cold water, red for hot/heated, green for DWV, purple for recycled/stormwater — and cross-checks the hydraulic legend against the architectural fixture schedule so you spot discrepancies before pricing.',
            ],
            [
                'Keep your Reece/Tradelink buy prices and labour units 100% private',
                'We deliver clean metric pipe lengths (lm), fittings allowances, and exact fixture counts — we never need your Reece, Tradelink, or Samios discounts or your plumber charge-out rates. Test our desk completely free ($0 upfront, no card) on your next live commercial or multi-res hydraulic tender. After that, our flat desk is $499/month for up to 10 jobs/month, backed by our 100% refund + $100 cash accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you split pipework by nominal diameter (DN) and service type?',
                'Yes. Cold water, hot/flow-return, recycled water, gas, DWV sanitary, and stormwater are all split on separate rows by DN size and material in metric linear metres (lm).',
            ],
            [
                'Do you cross-check the hydraulic drawings against the architectural fixture schedule?',
                'Yes. Whenever the architectural plan shows a fixture (like a disabled WC, cleaners sink, or Zip tap) that is missing or different on the hydraulic set, we flag it on the 1-page RFI & Assumptions tab.',
            ],
            [
                'Can I import your Excel BOQ into Simpro, EstimateOne, Buildxact, or Cubit?',
                'Yes. Every workbook is 100% unlocked .xlsx grouped by AS/NZS 3500 / NATSPEC hydraulic headings so you can drop in your own wholesaler rates and labour units immediately.',
            ],
            [
                'How does the $0 first job and $100 mistake penalty guarantee work?',
                'Send any live hydraulic tender completely free ($0 upfront, no card) and inspect the marked-up PDF and Excel BOQ in 10 hours. Paid plans are $499/month flat for up to 10 jobs/month, cancel anytime, backed by a 100% refund + $100 cash penalty if you catch a missed measurement or scale error.',
            ],
            [
                'Are you open over the Australian Christmas and New Year shutdown?',
                'Yes. Our estimating desk operates 24/7, 365 days a year with 10-hour turnaround right through Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day.',
            ],
        ],
    },
    'carpentry-framing': {
        slug: 'carpentry-framing',
        path: '/takeoff/au/carpentry-framing',
        usPath: '/takeoff/framing',
        ukPath: '/takeoff/uk/carpentry-joinery',
        label: 'Carpentry & Framing',
        standard: 'AS 1684 · Timber Lengths, Beams & Fix-Out',
        title: 'AU Carpentry & Timber Framing Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced timber framing, MGP10/MGP12 wall frames, LVL beams, decking, cladding & fix-out carpentry takeoffs for Australian chippies. Metric Excel + PDF in 10h. First job $0.',
        h1: 'Carpentry, Timber Framing & Fix-Out Takeoffs for Australian Builders',
        lead: 'Measuring every MGP10 stud wall, LVL lintel, Posi-Strut joist run, James Hardie cladding elevation, and internal door schedule by hand steals your evenings after site. Send your architectural and structural PDFs anytime — 24/7 including Christmas & New Year — and get colour-coded PDF overlays plus an unlocked metric Excel BOQ back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian carpentry and timber framing metric takeoff sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Structural framing', 'MGP10/MGP12 walls, LVL/HySpan beams, joists, trusses (lm / m²)'],
            ['Cladding & subfloor', 'Yellowtongue/Scyon flooring, Hardie cladding, decking (m²)'],
            ['Lock-up & fix-out', 'Doors, jambs, skirtings, architraves, eaves, stairs (each / lm)'],
        ],
        bullets: [
            'Load-bearing and non-load-bearing timber wall frames (90x45, 70x35 MGP10/MGP12, H2 blue/termite treated) split by ceiling height (lm / m²)',
            'Floor joists, bearers, Posi-Struts, I-joists, LVL/HySpan structural beams, lintels, posts, and bracing panels taken off straight from structural schedules',
            'Subfloor sheeting (19mm Yellowtongue, Scyon Secura wet-area flooring) and exterior claddings (James Hardie Axon, Linea, Villaboard, FC eaves) in m²',
            'Timber and composite decking (merbau, spotted gum, ModWood), pergolas, screens, and balustrades measured in m² and linear metres',
            'Complete lock-up and fix-out schedule: internal/external doors, cavity sliders, jambs, hardware sets, skirtings, architraves, and window reveals',
            'Unlocked metric Excel BOQ ready for Buildxact, Buildsoft Cubit, EstimateOne, or your timber yard quote request (Bunnings Trade, NHS, Dahlsens)',
        ],
        sections: [
            [
                'Built for Australian timber sizes, AS 1684 schedules, and builder tender deadlines',
                'Generic overseas estimators routinely quote US imperial 2x4s or miss engineered LVL beam callouts on the structural notes. Our dedicated human estimator works natively in Australian metric timber sizes (90x45, 190x45, 240x45, 300x63 LVL), cross-checks the structural framing plan against the architectural elevations, and flags any missing lintel or bracing callouts on a 1-page RFI tab.',
            ],
            [
                'Flat $499/mo for up to 10 tenders — keep your timber yard rates private',
                'Test our desk on a live custom home, duplex, knockdown-rebuild, or commercial carpentry package completely free ($0 upfront, no card). You get colour-coded PDF overlays and an unlocked metric Excel BOQ in 10 hours. Stay on our $499/month flat desk (up to 10 jobs/month, cancel anytime) backed by our 100% refund + $100 cash accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you separate structural framing, cladding/eaves, and internal fix-out?',
                'Yes. Wall/floor/roof framing, subfloor & exterior claddings, decking/external timber, and lock-up/fix-out (doors, skirtings, architraves, hardware) are broken into clean tabs so you can price labour and materials separately.',
            ],
            [
                'Do you read structural engineer LVL and lintel schedules?',
                'Yes. Every beam, lintel, post, and tie-down callout on the structural drawings is scheduled by member size and length in metric metres (lm) and cross-checked against openings on the architectural set.',
            ],
            [
                'Can I send your Excel straight to my timber yard or import it into Buildxact?',
                'Yes. The workbook is 100% unlocked .xlsx with clean metric m², lm, and item counts ready for Buildxact, Cubit, EstimateOne, or direct material-supplier quoting.',
            ],
            [
                'What if the plans are missing a beam size or cladding spec?',
                'We never guess silently. Missing specs or conflicts between architectural and structural sheets are highlighted on the PDF and listed on the 1-page RFI & Assumptions tab.',
            ],
            [
                'Are you open during the Dec–Jan Australian Christmas shutdown?',
                'Yes. Our estimating desk runs 24/7, 365 days a year with 10-hour turnaround — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day.',
            ],
        ],
    },
    'painting-finishes': {
        slug: 'painting-finishes',
        path: '/takeoff/au/painting-finishes',
        usPath: '/takeoff/painting',
        ukPath: '/takeoff/uk/painting-decorating',
        label: 'Painting & Finishes',
        standard: 'AS/NZS 2311 · Net Substrate m² & Trim lm',
        title: 'AU Commercial Painting Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced commercial & residential painting takeoffs for Australian painters. Wall, ceiling, render, door & trim m²/lm Excel BOQ + marked PDF in 10h. First job $0.',
        h1: 'Commercial & Residential Painting Takeoffs for Australian Subbies',
        lead: 'Measuring every room perimeter, deducting glazing, splitting set Gyprock from exterior render, and counting doors and skirtings across a 40-sheet commercial fit-out takes all night. Send your architectural PDFs anytime — 24/7 including Christmas & New Year — and get net substrate areas (m²), trim runs (lm), and colour-coded PDF overlays back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian commercial painting and finishes metric takeoff sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Interior walls & ceilings', 'Set Gyprock, wet-area, acoustic, feature walls by height (m²)'],
            ['Exterior substrates', 'Acrylic render, FC cladding, brickwork, eaves, fascias (m² / lm)'],
            ['Doors, frames & trims', 'Doors/jambs (each), skirtings, architraves, handrails (lm)'],
        ],
        bullets: [
            'Interior walls measured in net m² by exact ceiling height (2,400mm, 2,700mm, 3,000mm, high-level voids) with window/door deductions clearly shown',
            'Ceilings split by substrate: flush-set Gyprock, bulkheads, raked ceilings, exposed services/soffits, and wet-area ceilings (m²)',
            'Exterior surfaces separated by coating system: sand-cement/acrylic render, James Hardie FC cladding, face brickwork, steelwork, and eaves (m²)',
            'Full trim and joinery count: doors and frames (both sides), skirtings, architraves, window reveals, stairs, balustrades, and fascia/gutter runs (each / lm)',
            'Two-pack epoxy floors, anti-graffiti coatings, intumescent paint, and high-access/scaffold zones (>3.6m) flagged separately so you never underprice access',
            'Unlocked metric Excel BOQ grouped by room, level, and finish schedule — ready for EstimateOne, Buildxact, CostX, or Cubit',
        ],
        sections: [
            [
                'Net substrate areas split by ceiling height and access — zero flat-rate guesswork',
                'A 2.7m standard office wall and a 5.4m atrium void do not cost the same per square metre to roll, and set plasterboard does not take the same coat build as raw FC cladding or exterior render. Our dedicated human estimator reads the finishes schedule and reflected ceiling plans, splits every substrate and high-access zone cleanly, and colour-codes every room on the PDF so you can verify the numbers in 2 minutes.',
            ],
            [
                'Keep your Dulux/Taubmans trade prices and m² labour rates 100% private',
                'You get clean metric quantities (m², lm, door counts) — never bloated software markups and never sharing your painter crew rates. Test our desk completely free ($0 upfront, no card) on your next live commercial, strata, school, or multi-res painting tender. After that, our flat desk is $499/month for up to 10 jobs/month, backed by our 100% refund + $100 cash accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you deduct windows and doors from wall areas, and show the height?',
                'Yes. Wall areas are calculated using the exact ceiling heights from the RCP and elevations, with openings deducted and shown transparently in editable Excel columns.',
            ],
            [
                'Do you separate high-access walls (>3.6m) and different exterior substrates?',
                'Yes. High-reach voids/stairwells, exterior render, FC cladding, exposed soffits, epoxy floors, and feature finishes are all separated so you can apply the right Dulux/Taubmans system and scaffold allowance.',
            ],
            [
                'Can I import your Excel BOQ into EstimateOne, Buildxact, CostX, or Cubit?',
                'Yes. Every workbook is 100% unlocked .xlsx grouped by level, room, and AS/NZS 2311 / NATSPEC painting headings.',
            ],
            [
                'How fast is turnaround and what if you miss a room or scale?',
                '10 hours, 24/7, 365 days a year — including Christmas and New Year. Every paid job is backed by our 100% Refund + $100 Cash Accuracy Penalty Guarantee.',
            ],
            [
                'How do I claim my $0 free first painting takeoff?',
                'Email your architectural PDFs or EstimateOne tender link to hercules@dooza.org (no credit card required) and receive your colour-coded PDF and metric Excel BOQ within 10 hours.',
            ],
        ],
    },
    'flooring-tiling': {
        slug: 'flooring-tiling',
        path: '/takeoff/au/flooring-tiling',
        usPath: '/takeoff/flooring',
        ukPath: '/takeoff/uk/flooring',
        label: 'Flooring & Tiling',
        standard: 'AS 3958 & AS 3740 · Net m², Waste & Waterproofing',
        title: 'AU Flooring & Wall/Floor Tiling Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced porcelain tiling, wet-area waterproofing, hybrid/timber flooring, commercial vinyl & carpet tile takeoffs in Australia. Metric m²/lm Excel + PDF in 10h. First job $0.',
        h1: 'Flooring, Tiling & Waterproofing Takeoffs for Australian Subbies',
        lead: 'Forgetting full-height bathroom wall tiles, coved commercial vinyl skirtings, or AS 3740 waterproofing upturns can turn a winning tender into a loss. Send your architectural and finishes schedules anytime — 24/7 including Christmas & New Year — and get room-by-room metric areas (m²), trim runs (lm), and colour-coded PDF overlays back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian flooring and tiling metric takeoff markup sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Wall & floor tiling', 'Porcelain/ceramic, splashbacks, feature tiles + waste % (m²)'],
            ['Waterproofing & prep', 'AS 3740 wet-area membrane, screeds, floor levelling (m² / lm)'],
            ['Commercial & res flooring', 'Carpet tiles, sheet vinyl + coving, hybrid/timber, nosings (m²)'],
        ],
        bullets: [
            'Floor and wall tiling separated by finish code (e.g. TL-01, TL-02), tile format, and wall height (full-height vs dado vs splashback) in metric m²',
            'AS 3740 wet-area waterproofing membranes, shower hobs, recessed niches, bond breakers, sand-cement screeds, and acoustic underlays',
            'Commercial carpet tiles, broadloom carpet, welded sheet vinyl with 100mm/150mm coved skirtings, and tactile ground surface indicators (TGSIs)',
            'Engineered timber, hybrid SPC, laminate, and parquetry flooring with editable cut-waste % columns (10%–15% by pattern)',
            'Aluminium tile trims, expansion/movement joints, transition strips, stair nosings, and perimeter silicone runs measured in linear metres (lm)',
            'Unlocked metric Excel BOQ grouped by room, tenancy, and finish code — ready for EstimateOne, Buildxact, RIB CostX, or Buildsoft Cubit',
        ],
        sections: [
            [
                'Split by exact finishes-schedule code so supplier quotes take 5 minutes',
                'Commercial fit-outs and multi-res apartment builds rarely use one tile or one vinyl across the whole floorplate. Our dedicated human estimator cross-checks the floor plans against the finishes schedule and wet-area elevations, colour-codes every finish code (CP-01, SV-01, TL-01, TL-02, TB-01) on your PDF, and gives you net area plus an editable waste-factor column so you can apply your own Beaumont Tiles, National Tiles, or Interface buy rates immediately.',
            ],
            [
                'Zero risk on your first live tender + $100 accuracy penalty guarantee',
                'Test our desk on a live commercial, aged-care, medical, or multi-res flooring/tiling package completely free ($0 upfront, no card). You get colour-coded PDF overlays and an unlocked metric Excel BOQ in 10 hours. Stay on our $499/month flat desk (up to 10 jobs/month, cancel anytime) backed by our 100% refund + $100 cash accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you measure wall tiling heights from the wet-area elevations?',
                'Yes. Bathroom, laundry, and kitchen wall tiles are measured from the internal elevations (full-height, dado, shower recesses, splashbacks) and separated cleanly from floor tiling.',
            ],
            [
                'Do you include waterproofing (AS 3740), screeds, and coved vinyl skirtings?',
                'Yes. Wet-area waterproofing membranes, floor screeds, self-levelling compound areas, coved sheet vinyl skirtings, transition trims, and stair nosings are all measured separately in m² and lm.',
            ],
            [
                'Can I adjust the tile or carpet waste percentage inside the Excel file?',
                'Yes. Every workbook is 100% unlocked .xlsx with net area, an editable waste % cell, and gross order area so you control your own allowance.',
            ],
            [
                'What if the finishes schedule conflicts with the floor plan?',
                'We flag every conflict or missing finish code on both the colour-coded PDF overlay and a 1-page RFI & Assumptions tab so you can qualify your tender cleanly.',
            ],
            [
                'Are you open nights, weekends, and over the Australian Christmas break?',
                'Yes. We run 24/7, 365 days a year with 10-hour turnaround — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day.',
            ],
        ],
    },
    'brickwork-masonry': {
        slug: 'brickwork-masonry',
        path: '/takeoff/au/brickwork-masonry',
        usPath: '/takeoff/masonry',
        ukPath: '/takeoff/uk/brickwork-masonry',
        label: 'Brickwork & Masonry',
        standard: 'AS 3700 · Bricks/1000, Blockwork m² & Core-Fill m³',
        title: 'AU Brickwork & Blockwork Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced face brickwork, Besser blockwork, Dincel/AFS walls, core-fill concrete & lintel takeoffs for Australian brickies. Metric Excel + PDF in 10h. First job $0.',
        h1: 'Brickwork, Blockwork & Masonry Takeoffs for Australian Subbies',
        lead: 'Counting thousands of face bricks, 190mm core-filled Besser blocks, Dincel/AFS retaining walls, and galvanised steel lintels across multi-level elevations takes hours off your week. Send your architectural and structural PDFs anytime — 24/7 including Christmas & New Year — and get net m², brick/block counts, core-fill volumes (m³), and colour-coded PDF overlays back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian brickwork and blockwork metric takeoff markup sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Face & common brickwork', 'Net m² & brick counts (48.5/m² standard) + waste %'],
            ['Blockwork & permanent formwork', '190/140/90mm grey block, Dincel/AFS walls & core-fill (m² / m³)'],
            ['Sundries & structural', 'Lintels, wall ties, DPC/flashings, control joints, piers (lm / each)'],
        ],
        bullets: [
            'Face brickwork, bagged/rendered commons, feature brickwork, and cavity walls measured in net m² and converted to Australian standard brick counts (48.5 bricks/m² + editable waste %)',
            'Grey concrete blockwork (90mm, 140mm, 190mm, 290mm) and retaining walls separated by block series and wall height (m² & block counts)',
            'Core-fill concrete volumes (m³) and vertical/horizontal N12/N16 reinforcing steel (kg/t) calculated for structural blockwork and Dincel/AFS walls',
            'Galvanised steel lintels, shelf angles, brick piers, engaged piers, arches, and soldier courses scheduled by opening width',
            'Cavity flashings, DPC, weepholes, control/articulation joints, mortar volumes, and scaffolding/high-lift zones (>2.4m)',
            'Unlocked metric Excel BOQ ready for Austral, PGH, Boral, EstimateOne, Buildxact, RIB CostX, or Buildsoft Cubit',
        ],
        sections: [
            [
                'Measured the way Australian bricklayers and blocklayers actually quote',
                'Australian masonry subbies price brickwork per thousand laid and blockwork by block series plus core-fill cubic metres and rio. Our dedicated human estimator deducts all window and door openings cleanly from the elevations, separates single-skin, cavity, and fire-rated masonry walls, and colour-codes every wall elevation on your PDF so you can check the count in 2 minutes.',
            ],
            [
                'Test on a live EstimateOne or builder tender for $0 upfront',
                'Send any residential, multi-res, school, or commercial masonry package completely free ($0 upfront, no credit card) and receive your marked-up PDF and unlocked metric Excel BOQ in 10 hours. After that, our flat desk is $499/month for up to 10 jobs/month, backed by our 100% refund + $100 cash accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you convert brickwork m² into standard Australian brick counts?',
                'Yes. Every brick wall is measured in net m² (with openings deducted) and automatically converted to brick counts using Australian standard 230x110x76mm (48.5 bricks/m²) or your specified brick format, with an editable waste % column.',
            ],
            [
                'Do you calculate core-fill concrete (m³) and rio for 190mm blockwork and Dincel walls?',
                'Yes. Core-filled blockwork and permanent-formwork walls include calculated core-fill concrete volumes in m³ and N12/N16 vertical/horizontal bar schedules from the structural notes.',
            ],
            [
                'Do you schedule steel lintels, flashings, and control joints?',
                'Yes. Galvanised T-bars, flat bars, angle lintels, DPC/cavity flashings, and articulation joints are listed separately by size and linear metre.',
            ],
            [
                'Can I import your Excel BOQ into EstimateOne, Buildxact, CostX, or Cubit?',
                'Yes. The workbook is 100% unlocked .xlsx formatted to ANZSMM/NATSPEC masonry headings so you can plug in your own per-thousand lay rate and supplier pricing.',
            ],
            [
                'Are you open over the Australian Christmas and New Year shutdown?',
                'Yes. Our desk operates 24/7, 365 days a year with 10-hour turnaround — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day.',
            ],
        ],
    },
    'earthworks-civil': {
        slug: 'earthworks-civil',
        path: '/takeoff/au/earthworks-civil',
        usPath: '/takeoff/sitework',
        ukPath: '/takeoff/uk/groundworks-civils',
        label: 'Earthworks & Civil',
        standard: 'AS 3798 · Cut/Fill m³, Trenching & Civil Drainage',
        title: 'AU Earthworks, Excavation & Civil Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced bulk cut/fill earthworks, detail excavation, trenching, roadbase & civil drainage takeoffs for Australian civil contractors. Metric m³/m² Excel + PDF in 10h. First job $0.',
        h1: 'Earthworks, Excavation & Civil Takeoffs for Australian Contractors',
        lead: 'Underestimating bulk cut-and-fill volumes, spoil cartage, or deep stormwater trenching can wipe out an entire civil contract in week one. Send your civil, survey, and structural PDFs anytime — 24/7 including Christmas & New Year — and get bank/bulked cut-fill volumes (m³), trenching lengths (lm), pavement areas (m²), and colour-coded PDF overlays back in 10 hours. First live job $0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded Australian earthworks and civil metric takeoff markup sample',
        sampleLabel: 'AU Commercial Metric Sample · WA-10-2026',
        sampleRows: [
            ['Bulk & detail earthworks', 'Site scrape, cut/fill balance, footing & service trenches (m³)'],
            ['Pavements & sub-base', 'DGB20 roadbase, asphalt, concrete hardstand, kerb & gutter (m² / lm)'],
            ['Civil drainage & walls', 'RCP/uPVC pipes, pits, headwalls, retaining walls (lm / each)'],
        ],
        bullets: [
            'Site clearing, topsoil strip (m² / m³), and bulk cut-and-fill earthworks calculated from existing vs finished contour/spot levels with bank vs bulked columns',
            'Detail excavation for strip/pad footings, lift pits, OSD tanks, swimming pools, and service trenches split by depth band (0–1.5m, 1.5–3.0m, >3.0m)',
            'Imported engineered fill, DGB20/crushed rock sub-base, blinding sand, and spoil-to-tip cartage volumes in metric cubic metres (m³)',
            'Civil stormwater pipes (RCP, PVC, HDPE), grated pits, lintel pits, gross pollutant traps (GPTs), and subsoil ag-line drainage (lm / each)',
            'Asphalt and concrete pavements, heavy-duty hardstands, kerb and gutter profiles, footpaths, crossovers, and line marking (m² / lm)',
            'Unlocked metric Excel BOQ formatted cleanly for EstimateOne, RIB CostX, Buildsoft Cubit, or Buildxact — zero locked formulas',
        ],
        sections: [
            [
                'Cut, fill, trench depths, and sub-base split cleanly — never a single mystery lump sum',
                'Civil and earthworks tenders live or die on depth bands, bulking factors, and disposal volumes. Our dedicated human estimator cross-checks the survey contours against finished floor/pavement levels, separates topsoil strip, bulk cut/fill, detail excavation, and imported roadbase, and marks every zone in colour on your PDF so you can audit the volumes in minutes.',
            ],
            [
                'Keep your plant hire, tip fees, and crew rates 100% private',
                'You get pure metric m³, m², and linear metre schedules — you apply your own excavator, bobcat, truck-and-dog, and tip rates inside the unlocked Excel workbook. Test us completely free ($0 upfront, no card) on your next live civil or excavation tender. After that, our flat desk is $499/month for up to 10 jobs/month, backed by our 100% refund + $100 cash accuracy penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you separate bulk earthworks, topsoil strip, and detail trench excavation?',
                'Yes. Site strip, bulk cut-and-fill, footing/service trenching (split by depth band), and imported sub-base/roadbase are all separated cleanly in metric cubic metres (m³).',
            ],
            [
                'Do you show both bank (in-situ) and bulked/loose m³ for spoil cartage?',
                'Yes. We report net in-situ bank volumes (m³) alongside an editable bulking-factor cell so you can adjust for clay, sand, or sandstone conditions on your site.',
            ],
            [
                'Do you measure civil stormwater pipes, pits, and kerb & gutter?',
                'Yes. RCP/uPVC/HDPE pipe runs by diameter and depth, stormwater pits/headwalls, OSD chambers, kerb profiles, and asphalt/concrete hardstands are all included.',
            ],
            [
                'What if the civil set is missing finished levels or geotechnical rock depths?',
                'We never guess silently. Missing RLs, contour gaps, or unconfirmed rock/water-table assumptions are highlighted on the PDF and listed on the 1-page RFI & Assumptions tab.',
            ],
            [
                'Are you open nights, weekends, and during the Australian Christmas shutdown?',
                'Yes. Our estimating desk runs 24/7, 365 days a year with 10-hour turnaround — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day.',
            ],
        ],
    },
};
