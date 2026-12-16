// Buyer-voice grounded UK trade takeoff pages (/takeoff/uk/<slug>)
// Unified UK offer: £0 first live takeoff (10h, no card), £399/mo flat up to 10 jobs/mo,
// 24/7 open through UK Christmas & New Year shutdown, 100% refund + £80 cash penalty guarantee.

export const UK_TAKEOFF_PRICE_ROWS = [
    ['First live tender takeoff (any size, metric PDF + NRM2 Excel BOQ)', '£0 upfront (completely free, no card)'],
    ['Dedicated UK Trade Estimating Desk (up to 10 jobs/month, rolling monthly)', '£399/mo flat · cancel anytime'],
    ['Turnaround time (including nights, weekends & Dec–Jan Christmas shutdown)', '10 hours · 24/7, 365 days'],
    ['Accuracy & scale-error protection', '100% refund + £80 cash penalty'],
    ['Pricing & margin privacy', 'Raw metric quantities only — you keep your rates'],
];

export const UK_TAKEOFF_PAGES = {
    drywall: {
        slug: 'drywall',
        path: '/takeoff/uk/drywall',
        usPath: '/takeoff/drywall',
        auPath: '/takeoff/au/gyprock-ceilings',
        label: 'Drylining & MF Ceilings',
        standard: 'RICS NRM2 · NBS · British Gypsum & Metsec (m² / lm)',
        title: 'UK Drylining & MF Ceiling Takeoff Service | 10-Hr NRM2 BOQ | Dooza',
        description: 'Outsourced UK drylining, British Gypsum partition & Metsec MF ceiling takeoffs. RICS NRM2 metric m²/lm Excel BOQ + marked PDF in 10h. First tender £0.',
        h1: 'Drylining, Partitions & MF Ceiling Takeoffs for UK Subcontractors',
        lead: 'Stop counting partition schedules and reflected ceiling plans at 11 PM before a main-contractor tender return closes. Send your architectural PDFs anytime — 24/7 including the UK Christmas shutdown — and get colour-coded PDF markups plus an unlocked RICS NRM2 Excel BOQ (m² and lm) back in 10 hours. Your first live tender is completely free (£0 upfront).',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric drylining and framing takeoff markup sample showing measured zones',
        sampleLabel: 'Metric Commercial Markup Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Board & lining split', '12.5mm / 15mm WallBoard, FireLine, SoundBloc, MR (m²)'],
            ['Framing & MF ceilings', '50/70/92/146mm Gypframe studs, MF5/MF6/MF7 grids (m² / lm)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + Causeway / Conquest / CostX Excel'],
        ],
        bullets: [
            '12.5mm & 15mm Gyproc WallBoard, FireLine, SoundBloc, Moisture Resistant (MR), and DuraLine partitions split by wall type and layer count (m²)',
            '50mm, 70mm, 92mm & 146mm British Gypsum Gypframe / Metsec C-studs, deflection head tracks, and acoustic/fire-rated shaftwall systems (lm / m²)',
            'GypCeiling MF & Metsec suspended ceilings (MF5 ceiling sections, MF6 perimeter channels, MF7 primary channels), suspended lay-in grids & mineral wool cavity quilt (m²)',
            'Shadow-gap perimeter trims, bulkhead drops, tape & jointing vs skim plaster finishes, movement joints, and 600×600mm plasterboard-faced access hatches (lm / nr)',
            'NRM2 opening deductions (>0.5 m² / >1.0 m² per spec) plus a 1-page RFI notes tab flagging missing partition heights, fire ratings, or unscaled sheets',
            'Unlocked .xlsx BOQ structured by RICS NRM2 / SMM7 & NBS work sections — drop straight into Causeway, Conquest, RIB CostX, Bluebeam Revu, or Excel',
        ],
        sections: [
            [
                'Why UK drylining contractors outsource takeoffs (and keep their labour rates private)',
                'Commercial fit-out and residential tenders via Builders’ Conference, Glenigan, or main-contractor portals routinely drop 50+ architectural sheets, three revisions, and a Friday noon return. Measuring every partition type, deflection head, and MF ceiling bulkhead yourself eats your evenings — and hiring a full-time junior estimator in the UK runs £45,000–£65,000+ plus employer NI, pension, and Causeway or CostX licences. With Dooza, one dedicated human estimator measures raw metric quantities (m², lm, nr) with blank rate columns so your subbie labour rates and CCF/SIG/Encon merchant discounts never leave your office.',
            ],
            [
                'Measured to RICS NRM2 & NBS wall schedules — not flat AI guesses',
                'Generic AI takeoff apps routinely miss soffit-to-slab partition heights, confuse single-layer and double-layer 15mm FireLine/SoundBloc acoustic specs, or ignore perimeter shadow gaps and access hatches buried in the reflected ceiling plan. Every Dooza takeoff is cross-checked by a dedicated human estimator against the partition schedule, RCP, and NBS specification, colour-coded on your PDF so you can audit every room in 2 minutes, and backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you measure drylining and MF ceilings to RICS NRM2 and NBS specifications?',
                'Yes. Every UK drylining takeoff is measured in metric units (m² for partition linings, MF ceiling grids, and mineral wool insulation; lm for perimeter channels, shadow gaps, bulkheads, and deflection heads; nr for access hatches and service penetrations) aligned to RICS NRM2 / SMM7 and your NBS wall and ceiling schedules.',
            ],
            [
                'Can I import your Excel BOQ into Causeway, Conquest, RIB CostX, or Excel?',
                'Yes. You receive an unlocked .xlsx workbook grouped by floor, zone, and NRM2 work section with zero locked formulas — ready to price directly in Excel or paste cleanly into Causeway, Conquest Estimating, RIB CostX, or Eque2.',
            ],
            [
                'Do I have to share my drylining labour rates or merchant discounts?',
                'No. Start with raw metric quantities and blank rate columns so your margins stay 100% in-house. Once you trust your dedicated estimator, you can optionally share your preferred waste % or board-size rules and they will apply them on every tender.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Send any live UK tender or past drawing set — completely free (£0 upfront, no credit card) — and inspect the colour-coded PDF and NRM2 Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, rolling monthly, cancel anytime. If you catch a missed measurement or scale error on any paid job, we refund 100% of that job and pay you £80 cash.',
            ],
            [
                'Are you open during the UK Christmas and New Year shutdown?',
                'Yes. Our estimating desk runs 24/7, 365 days a year — including Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day — with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
    roofing: {
        slug: 'roofing',
        path: '/takeoff/uk/roofing',
        usPath: '/takeoff/roofing',
        auPath: '/takeoff/au/colorbond-roofing',
        label: 'Roofing & Cladding',
        standard: 'RICS NRM2 · BS 5534 / BS 6229 · Pitch-Adjusted m² & lm',
        title: 'UK Roofing & Cladding Takeoff Service | 10-Hr NRM2 BOQ | Dooza',
        description: 'Pitch-adjusted UK roofing & cladding takeoffs: Kingspan composite panels, single-ply flat roofs, pitched slate/tile, PIR insulation & flashings in 10h. First job £0.',
        h1: 'Roofing & Cladding Takeoffs for UK Commercial & Domestic Roofers',
        lead: 'Flat-plan measurements burn roofing contractors on steep pitches, tapered PIR flat-roof schemes, and commercial parapet flashings. Send your roof plans, elevations, and NBS specs anytime — 24/7 including the Christmas shutdown — and get true pitch-adjusted roof areas (m²), full flashing & coping schedules (lm), and colour-coded PDF overlays back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-roof-markup.webp',
        sampleAlt: 'Colour-coded commercial roofing takeoff markup sample showing measured roof planes and ridges',
        sampleLabel: 'Commercial Roof Markup Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Pitch-adjusted & flat roofs', 'Kingspan panels, single-ply, slate/tile, PIR + VCL (m²)'],
            ['Flashings, gutters & trim', 'Code 4/5/6 lead, PPC copings, ridges, valleys, RWOs (lm / nr)'],
            ['Audit & import ready', 'Colour-coded PDF overlay + Causeway / Conquest / CostX Excel'],
        ],
        bullets: [
            'True pitch-adjusted pitched roofs (natural slate, clay & concrete tiles, battens, breathable membrane per BS 5534) using exact elevation pitch multipliers (m²)',
            'Commercial cladding & Kingspan QuadCore / KS1000RW insulated composite roof & wall panels, standing seam, and built-up metal systems with waste % (m²)',
            'Flat roofing build-ups per BS 6229: single-ply membrane (Sarnafil, Bauder, Protan), felt/torch-on, liquid systems, VCL, and tapered/flat PIR insulation (m²)',
            'Linear schedules for Code 4/5/6 lead flashings, aluminium/PPC wall copings, ridge & hip tiles, valley gutters, eaves drip trims, and fascia/soffit runs (lm)',
            'Rainwater goods & roof ancillaries: box & eaves gutters, rainwater outlets (RWOs), downpipes, rooflights, AOVs, svp weathering slates, and man-safe posts (lm / nr)',
            'Unlocked RICS NRM2 Excel BOQ with elevation cross-checks and a 1-page RFI tab flagging missing pitches, parapet upstand heights, or tapered insulation falls',
        ],
        sections: [
            [
                'True pitch-adjusted roof areas and parapet upstands — never flat 2D guesses',
                'Automated measuring tools and rushed bureaus routinely take off flat plan area without applying the pitch multiplier from the architectural elevations, or forget the extra vertical membrane area on flat-roof parapet upstands and rooflight kerbs. Your dedicated Dooza estimator cross-checks the roof plan against every elevation and section, separates pitched planes, flat-roof upstands, and linear flashings by girth, and colour-codes every zone on your PDF so you can audit the entire roof in 2 minutes.',
            ],
            [
                '£399/mo flat for up to 10 UK tenders — zero per-job bureau fees',
                'UK estimating bureaus regularly bill £250–£750+ per commercial re-roof, industrial cladding package, or housing-association tender, which eats your margin when you only win 1 in 5 bids. After your completely free (£0 upfront) first live takeoff, Dooza is £399/month flat for up to 10 jobs/month, rolling monthly, backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you apply exact pitch multipliers from elevations for pitched roofs and cladding?',
                'Yes. Every sloped roof plane is pitch-adjusted using the exact pitch shown on the architectural elevations and sections. If a pitch is missing on the tender pack, we state the assumed pitch clearly on both the marked-up PDF and the Excel assumptions tab.',
            ],
            [
                'Do you measure flat-roof upstands, tapered PIR insulation, and PPC copings separately?',
                'Yes. Main flat-roof field areas (m²), vertical parapet/kerb upstands (lm or m² per NRM2), VCL and PIR insulation layers, Code 4/5/6 lead flashings, aluminium/PPC copings, rainwater outlets (RWOs), and rooflights are all broken out cleanly.',
            ],
            [
                'Can I test you on a live UK roofing tender for free before paying anything?',
                'Yes. Your first live takeoff is £0 upfront with zero credit card required. Upload your PDF plans or email hercules@dooza.org and receive your colour-coded PDF overlay and unlocked NRM2 Excel BOQ within 10 hours.',
            ],
            [
                'What if you miss a roof plane, flashing run, or scale change?',
                'You are protected by our 100% Refund + £80 Cash Penalty Guarantee. If you catch a missed measurement or scale error on any paid job, we refund that job in full and pay you £80 cash — no fine print.',
            ],
            [
                'Will my labour rates and supplier discounts stay private?',
                'Yes. We deliver raw metric quantities with blank pricing columns so your roofing gang rates and SIG/Burton/MKM merchant terms stay 100% confidential inside your own Excel or estimating system.',
            ],
        ],
    },
    electrical: {
        slug: 'electrical',
        path: '/takeoff/uk/electrical',
        usPath: '/takeoff/electrical',
        auPath: '/takeoff/au/electrical',
        label: 'Electrical & Comms',
        standard: 'RICS NRM2 · BS 7671 (18th Ed) · Counts & Cable Runs (nr / lm)',
        title: 'UK Electrical Takeoff & BOQ Service | 10-Hr NRM2 Counts | Dooza',
        description: 'Outsourced UK electrical & comms takeoffs: luminaires, 13A sockets, DBs, cable tray, SWA sub-mains, fire alarm & Cat6A data. NRM2 Excel + marked PDF in 10h. First job £0.',
        h1: 'Electrical & Comms Takeoffs for UK M&E Subcontractors',
        lead: 'Counting 1,400 luminaire symbols, emergency exit signs, fire alarm devices, and cable tray runs across 25 PDF floor plans at midnight is how missed circuits kill a tender margin. Send your electrical drawings and luminaire schedules anytime — 24/7 including Christmas — and get colour-coded PDF counts plus an unlocked RICS NRM2 Excel BOQ back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded commercial electrical takeoff markup sample showing counted fixtures and containment runs',
        sampleLabel: 'Metric Electrical Takeoff Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Lighting & small power', 'Luminaires by type code, 13A sockets, FCUs, isolators (nr)'],
            ['Containment & sub-mains', 'Galv cable tray, ladder, dado trunking, conduit, SWA (lm)'],
            ['Fire, data & security', 'BS 5839 fire devices, Cat6/6A points, CCTV, access (nr / lm)'],
        ],
        bullets: [
            'Lighting counts split by exact luminaire schedule code: LED panels, downlights, linear pendants, high-bays, PIR sensors, and emergency/exit luminaires (nr)',
            'Small power & accessories: 13A twin switched sockets, floor boxes, fused connection units (FCUs), cleaner sockets, rotary isolators, and EV chargers (nr)',
            'Containment schedules measured in linear metres: galvanised cable tray, heavy-duty cable ladder, basket tray, steel conduit, and PVC/aluminium dado trunking (lm)',
            'Distribution & sub-mains: main LV switchboards, sub-main SWA cable runs by core/size, distribution boards (DBs), consumer units, and metering (nr / lm)',
            'Fire & life safety (BS 5839), structured cabling (Cat6 / Cat6A data outlets, patch panels, comms racks), access control, intruder alarm, and CCTV points (nr)',
            'CDP (Contractor-Designed Portion) scope cross-checks flagging missing luminaire schedules, ceiling heights, or riser diagrams on a 1-page RFI tab',
        ],
        sections: [
            [
                'Built for UK Contractor-Designed Portion (CDP) & performance-spec tenders',
                'Under RICS NRM2, electrical packages are frequently issued as Contractor-Designed Portions (CDP) or performance specifications with patchy symbol legends and late M&E consultant addenda. Counting every lighting type, containment size, and fire-alarm device manually eats your week — and hiring a full-time electrical estimator in the UK costs £50,000–£75,000+ before software seats. Dooza gives you one dedicated human estimator who counts every symbol by legend code, marks each circuit family in a distinct colour on your PDF, and hands you an unlocked Excel BOQ in 10 hours.',
            ],
            [
                'Audit every floor in 2 minutes — backed by our £80 mistake penalty',
                'You never have to trust a black-box spreadsheet. Every Excel count maps 1:1 to colour-coded symbols and measured containment lines on the PDF overlay so you can spot-check any floor in 2 minutes before dropping your Edmundson, CEF, or Rexel net prices and labour norms into the blank rate columns. If you catch a missed fixture or scale error on any paid job, we refund 100% of that job and pay you £80 cash.',
            ],
        ],
        faq: [
            [
                'Do you split luminaires and accessories by the exact M&E legend codes?',
                'Yes. Every lighting fitting, emergency luminaire, PIR sensor, 13A socket, FCU, fire-alarm device, and data outlet is counted and grouped by the exact symbol code on the consultant’s drawing legend and luminaire schedule.',
            ],
            [
                'Do you measure containment runs and sub-main SWA cables in linear metres?',
                'Yes. Galvanised cable tray, basket tray, ladder rack, dado/skirting trunking, conduit runs, and SWA sub-main routes are measured in linear metres (lm) by width/size, with riser drops flagged clearly in the assumptions tab.',
            ],
            [
                'Can I paste your BOQ into Trimble Estimation, Amtech, Causeway, Conquest, or Excel?',
                'Yes. You get an unlocked .xlsx workbook grouped by floor, distribution board/system, and RICS NRM2 Work Section 38 headings with zero locked formulas, ready for Excel or any UK electrical estimating package.',
            ],
            [
                'How does the £0 first takeoff and £399/mo desk pricing work?',
                'Send your first live electrical tender completely free (£0 upfront, no credit card) and inspect the colour-coded PDF + Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, rolling monthly, cancel anytime.',
            ],
            [
                'Are you open nights, weekends, and through the UK Christmas shutdown?',
                'Yes. We operate 24/7, 365 days a year with the same 10-hour turnaround and zero holiday or weekend rush fees.',
            ],
        ],
    },
    'plumbing-mechanical': {
        slug: 'plumbing-mechanical',
        path: '/takeoff/uk/plumbing-mechanical',
        usPath: '/takeoff/plumbing',
        auPath: '/takeoff/au/plumbing-hydraulics',
        label: 'Plumbing & Mechanical (M&E)',
        standard: 'RICS NRM2 · BS EN 806 / CIBSE · Pipework, Ductwork & Plant (lm / m² / nr)',
        title: 'UK Plumbing & Mechanical (M&E) Takeoff Service | 10-Hr BOQ | Dooza',
        description: 'Outsourced UK plumbing, heating & HVAC mechanical takeoffs: copper/Mapress pipework, sanitaryware, LTHW, ductwork, dampers & plant. NRM2 Excel + PDF in 10h. First job £0.',
        h1: 'Plumbing, Heating & Mechanical (M&E) Takeoffs for UK Contractors',
        lead: 'Tracing 15mm–108mm copper and Mapress pipework, above-ground drainage, LTHW heating runs, and galvanised HVAC ductwork across multi-floor PDF packs eats entire weekends. Send your mechanical and public-health drawings anytime — 24/7 including Christmas — and get colour-coded PDF overlays plus an unlocked RICS NRM2 Excel BOQ back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded commercial plumbing and mechanical takeoff markup sample showing measured runs and schedules',
        sampleLabel: 'Metric M&E Takeoff Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Public health & plumbing', 'Sanitaryware, TMV3s, copper/Mapress/PEX, soil & waste (nr / lm)'],
            ['Heating & chilled water', 'LTHW/CHW pipework by dia, valves, radiators, insulation (lm / nr)'],
            ['HVAC & ventilation', 'Galv rect/spiral ductwork, VCDs, fire dampers, grilles, FCUs (m² / lm)'],
        ],
        bullets: [
            'Public health & sanitaryware: WCs, WHBs, urinals, sinks, taps, TMV3 mixing valves, WRAS-approved isolation valves, and booster sets counted by schedule tag (nr)',
            'Hot, cold & gas pipework measured in linear metres by diameter and material (15mm–108mm copper, Mapress stainless/carbon steel, PEX, MDPE) with valve & fitting counts (lm / nr)',
            'Above-ground soil, waste & vent (uPVC, HDPE, cast iron) and internal rainwater pipework split by diameter, plus rodding eyes, traps, and SVP terminations (lm / nr)',
            'LTHW heating & chilled water (CHW) distribution pipework by diameter, thermal insulation thickness, radiators, radiant panels, commissioning sets, and plantroom valves (lm / nr)',
            'HVAC ventilation: galvanised rectangular ductwork (m²), spiral circular ducting (lm), flexible connections, VCDs, fire/smoke dampers, attenuators, grilles, diffusers, AHUs & FCUs',
            'Unlocked RICS NRM2 Work Section 38 Excel BOQ with a 1-page RFI notes tab flagging missing riser heights, pipe insulation specs, or CDP plant schedules',
        ],
        sections: [
            [
                'Clean pipework, ductwork, and plant schedules — ready for your own rates',
                'UK mechanical and public-health tenders are notoriously heavy on cross-referencing: plant schedules on M01, ductwork on M04, LTHW pipework on M05, and sanitaryware on the architectural drawings. Missing a floor of fire dampers or misreading a 1:50 vs 1:100 mechanical plan destroys a lump-sum tender. Your dedicated Dooza human estimator checks every sheet scale, splits every pipe and duct run by diameter and system, marks every run in a distinct colour on your PDF, and leaves the pricing columns blank so your Wolseley, City Plumbing, or BSS terms stay 100% private.',
            ],
            [
                '£399/mo flat for up to 10 M&E tenders — 10-hour turnaround 24/7',
                'Hiring a senior UK mechanical estimator costs £55,000–£80,000+ plus NI and pension, while freelance M&E estimators routinely quote £400–£1,200+ per tender with 5-day lead times. Test Dooza completely free (£0 upfront, no card) on your next live plumbing or HVAC tender. After that, it is £399/month flat for up to 10 jobs/month, cancel anytime, backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you separate pipework by diameter, material, and system (BCWS, HWS, LTHW, CHW, drainage)?',
                'Yes. Every pipework system is measured in linear metres (lm) and split by exact nominal diameter (e.g., 15mm, 22mm, 28mm, 35mm, 42mm, 54mm, 67mm, 76mm, 108mm) and material (copper, Mapress, PEX, uPVC, cast iron) straight from the mechanical legend.',
            ],
            [
                'Do you measure both HVAC ductwork (m² / lm) and dampers, grilles, and plant items?',
                'Yes. Rectangular galvanised ductwork is measured in m² (or lm by duct size), circular spiral ducting in lm, and all VCDs, fire/smoke dampers, attenuators, grilles, diffusers, FCUs, split AC units, and AHUs are counted individually (nr) by schedule reference.',
            ],
            [
                'Can I import your Excel BOQ into Causeway, Conquest, Trimble, Ensign, or Excel?',
                'Yes. You receive an unlocked .xlsx workbook aligned to RICS NRM2 Work Section 38 with zero locked formulas so you can drop in your own labour norms and merchant net prices immediately.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Upload your first live plumbing or mechanical tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open over the UK Christmas and New Year shutdown?',
                'Yes. Our estimating desk operates 24/7, 365 days a year with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
};
