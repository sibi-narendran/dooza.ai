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
    'concrete-groundworks': {
        slug: 'concrete-groundworks',
        path: '/takeoff/uk/concrete-groundworks',
        usPath: '/takeoff/concrete',
        auPath: '/takeoff/au/concrete-formwork',
        label: 'Concrete & Groundworks',
        standard: 'RICS NRM2 · BS 8500 / BS EN 1992 · m³, m² & Tonnes',
        title: 'UK Concrete & Groundworks Takeoff Service | 10-Hr NRM2 BOQ | Dooza',
        description: 'Outsourced UK groundworks, concrete slab, foundation, formwork & BRC mesh/rebar takeoffs. RICS NRM2 metric m³/t Excel BOQ + marked PDF in 10h. First tender £0.',
        h1: 'Concrete, Foundations & Groundworks Takeoffs for UK Contractors',
        lead: 'Measuring reduced-level dig, trench foundations, C32/40 concrete pours, A252/A393 BRC mesh laps, and edge formwork across structural drawings takes an entire weekend. Send your civil and structural PDFs anytime — 24/7 including the Christmas shutdown — and get colour-coded PDF overlays plus an unlocked RICS NRM2 Excel BOQ (m³, m², tonnes) back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric concrete and groundworks takeoff markup sample showing measured structural zones',
        sampleLabel: 'Metric Structural Takeoff Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Concrete pours by grade', 'C20/25–C40/50 slabs, strip/pad footings, pile caps (m³)'],
            ['Reinforcement & formwork', 'A142/A252/A393 BRC mesh, B500B rebar, shuttering (t / m²)'],
            ['Groundworks & sub-base', 'Excavation, muck-away, MOT Type 1, Visqueen DPM (m³ / m²)'],
        ],
        bullets: [
            'Ready-mix concrete volumes split by BS 8500 grade (C20/25, C25/30, C32/40, GEN1–GEN3) across ground-bearing slabs, suspended slabs, pile caps, ground beams & strip/pad footings (m³)',
            'BRC steel fabric mesh (A142, A193, A252, A393, B503) with sheet-lap allowances plus B500B high-yield rebar schedules converted to kg / tonnes',
            'Formwork & shuttering: slab edge boards, step-downs, kickers, retaining walls, plinths, and soffit formwork measured net per RICS NRM2 (m² / lm)',
            'Groundworks & earthworks: topsoil strip, reduced-level excavation, trench dig, disposal off-site (muck-away) with bulking notes, and MOT Type 1 / 6F2 granular sub-base (m³ / m²)',
            'Ancillaries: 1200g/2000g Visqueen DPM, radon/gas membranes, blinding concrete, Perimeter/under-slab PIR insulation, expansion joints, and saw cuts',
            'Unlocked RICS NRM2 Work Sections 5 & 11 Excel BOQ with structural-to-architectural cross-checks and a 1-page RFI tab flagging missing slab thicknesses or invert levels',
        ],
        sections: [
            [
                'Clean m³ pours, mesh laps, and muck-away volumes — zero guesswork',
                'Groundworks and RC-frame tenders routinely hide thickenings, lift-pit deepenings, and step-downs on separate structural section sheets. Missing a 150mm slab thickening or forgetting BRC mesh lap allowances can wipe out a groundworks margin overnight. Your dedicated Dooza human estimator cross-checks the foundation layout against every structural section, marks every pour zone and excavation depth in a distinct colour on your PDF, and hands you an unlocked Excel BOQ ready for your own concrete, grab-lorry, and gang rates.',
            ],
            [
                '£399/mo flat for up to 10 UK tenders — backed by our £80 penalty guarantee',
                'UK estimating bureaus regularly charge £300–£800+ per groundworks or RC-frame package, while an in-house estimator costs £55,000–£80,000+ plus NI and pension. Test Dooza completely free (£0 upfront, no card) on your next live tender. After that, it is £399/month flat for up to 10 jobs/month, rolling monthly, backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you split concrete volumes by BS 8500 mix grade and structural element?',
                'Yes. Every pour is separated by mix grade (e.g., GEN1 blinding, C25/30 strip footings, C32/40 power-floated slab, C40/50 pile caps) and element type in cubic metres (m³) per RICS NRM2.',
            ],
            [
                'Do you include BRC mesh lap allowances and B500B rebar tonnage?',
                'Yes. A142/A193/A252/A393 mesh is reported both net (m²) and in sheet counts with standard lap/waste allowance, and bar reinforcement schedules are converted cleanly to kg and tonnes.',
            ],
            [
                'Can you measure excavation, muck-away, and MOT Type 1 sub-base too?',
                'Yes. Topsoil strip, reduced-level dig, trench excavation, off-site disposal volumes (m³), and compacted MOT Type 1 / 6F2 sub-base layers are broken out cleanly alongside the concrete package.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Send your first live UK groundworks or concrete tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + NRM2 Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open over the UK Christmas and New Year shutdown?',
                'Yes. We run 24/7, 365 days a year with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
    'brickwork-masonry': {
        slug: 'brickwork-masonry',
        path: '/takeoff/uk/brickwork-masonry',
        usPath: '/takeoff/masonry',
        auPath: '/takeoff/au/brickwork-masonry',
        label: 'Brickwork & Masonry',
        standard: 'RICS NRM2 · BS EN 771 · Net m², Bricks & Blocks',
        title: 'UK Brickwork & Blockwork Takeoff Service | 10-Hr NRM2 BOQ | Dooza',
        description: 'Outsourced UK brickwork, blockwork & masonry takeoffs: facing bricks (60/m²), dense/aerated blocks, cavity insulation, Catnic lintels & DPCs. NRM2 Excel in 10h. First job £0.',
        h1: 'Brickwork, Blockwork & Masonry Takeoffs for UK Subcontractors',
        lead: 'Taking off facing brickwork elevations, 100mm/140mm inner-leaf blockwork, cavity insulation, and lintel schedules across 30 house-type or apartment drawings eats your week. Send your architectural PDFs anytime — 24/7 including Christmas — and get net m² areas, brick/block counts, and colour-coded PDF overlays back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric brickwork and masonry takeoff markup sample showing measured wall elevations',
        sampleLabel: 'Metric Masonry Takeoff Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Facing brick & blockwork', 'Net m² + 60 bricks/m² & 10 blocks/m² with waste %'],
            ['Cavity & structural items', 'DriTherm/PIR batts, wall ties, DPC, cavity trays (m² / lm)'],
            ['Lintels & sundries', 'Catnic/IG lintels by span, windposts, weep vents (nr / lm)'],
        ],
        bullets: [
            'Facing brickwork, engineering bricks (Class A/B below DPC), and feature brick panels measured net in m² with 60 bricks/m² + your chosen waste % conversion',
            '100mm, 140mm & 215mm dense concrete, medium-dense, and aerated (Celcon / Thermalite) blockwork split by strength (3.6N / 7.3N) and wall leaf (m² / blocks)',
            'Full-fill and partial-fill cavity wall insulation (Knauf DriTherm, Rockwool, Kingspan Kooltherm PIR) measured net in m² with opening deductions per NRM2',
            'DPCs, stepped cavity trays, stop ends, weep vents, cavity closers, stainless-steel wall ties, movement joints, and fire-barrier socks (lm / nr)',
            'Lintel & structural masonry schedule: Catnic / IG / Keystone steel lintels, concrete padstones, windposts, and masonry support angles matched to window/door openings (nr / lm)',
            'Unlocked RICS NRM2 Work Section 14 Excel BOQ with elevation-to-plan opening cross-checks and a 1-page RFI tab flagging missing lintel bearings or brick bond changes',
        ],
        sections: [
            [
                'Elevation-to-plan cross-checks — never double-counted openings or missed gables',
                'Rushed masonry takeoffs routinely forget gable-end triangles, omit below-DPC engineering courses, or miss stepped cavity trays over abutting flat roofs. Your dedicated Dooza human estimator checks every elevation against the floor plans and window/door schedules, deducts openings strictly to RICS NRM2 rules, separates every brick and block specification, and colour-codes each wall type on your PDF so you can verify every elevation in 2 minutes.',
            ],
            [
                'Keep your bricklaying gang rates & merchant rebates 100% private',
                'Whether you price labour-only per thousand bricks or full supply-and-fix for UK housebuilders and main contractors, Dooza delivers raw metric quantities with blank pricing columns so your Ibstock, Wienerberger, Forterra, or Travis Perkins terms never leave your desk. Test your first live tender for £0 upfront — then £399/month flat for up to 10 jobs/month, backed by our 100% refund + £80 penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you provide both net m² and brick/block count conversions?',
                'Yes. Every brickwork and blockwork item is reported in net square metres (m²) per RICS NRM2, alongside a clean conversion column using standard UK 60 bricks/m² and 10 blocks/m² plus your chosen waste percentage.',
            ],
            [
                'Do you schedule Catnic/IG lintels, padstones, DPCs, and cavity trays?',
                'Yes. Every structural opening is matched to its lintel span and bearing allowance, alongside linear metres of DPC, cavity closers, movement joints, and enumerated cavity trays, weep vents, and padstones.',
            ],
            [
                'Can I import your Excel BOQ into Causeway, Conquest, CostX, or my own Excel rate sheet?',
                'Yes. You receive an unlocked .xlsx workbook grouped by plot/block, elevation, and RICS NRM2 Work Section 14 headings with zero locked formulas.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Upload your first live UK brickwork tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + NRM2 Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open over the UK Christmas and New Year shutdown?',
                'Yes. Our estimating desk operates 24/7, 365 days a year with the same 10-hour turnaround and zero holiday rush fees.',
            ],
        ],
    },
    'painting-decorating': {
        slug: 'painting-decorating',
        path: '/takeoff/uk/painting-decorating',
        usPath: '/takeoff/painting',
        auPath: '/takeoff/au/painting-finishes',
        label: 'Painting & Decorating',
        standard: 'RICS NRM2 · BS 6150 · Net Wall, Ceiling & Joinery (m² / lm / nr)',
        title: 'UK Painting & Decorating Takeoff Service | 10-Hr NRM2 BOQ | Dooza',
        description: 'Outsourced UK commercial painting & decorating takeoffs: mist + 2-coat walls/ceilings, doors, frames, skirting, intumescent steel & external masonry. NRM2 Excel in 10h. First job £0.',
        h1: 'Painting & Decorating Takeoffs for UK Commercial Decorators',
        lead: 'Measuring every room perimeter, ceiling height change, door/frame side, skirting run, and staircase balustrade from finish schedules at night costs you tenders you should be winning. Send your architectural PDFs and NBS finish schedules anytime — 24/7 including Christmas — and get net paintable m², linear trim schedules, and colour-coded PDFs back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric painting and decorating takeoff markup sample showing measured rooms and finishes',
        sampleLabel: 'Metric Finishes Takeoff Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Walls & ceilings (net m²)', 'Mist + 2 coats contract/diamond matt, eggshell, feature walls'],
            ['Woodwork & joinery', 'Doors/frames (sides), skirting, architraves, stairs (nr / lm)'],
            ['Specialist & external', 'Intumescent steel, external masonry, metalwork (m² / lm)'],
        ],
        bullets: [
            'Internal plaster/plasterboard walls and ceilings measured net in m² (checking exact room ceiling heights from RCPs/sections) with NRM2 opening deductions',
            'Finishes split cleanly by NBS / Dulux Trade / Crown / Johnstone’s system: mist coat + 2 coats contract matt, diamond matt, acrylic eggshell, hygiene coatings & feature colours',
            'Internal joinery & woodwork schedules: flush/panelled doors (both sides), door frames/linings, window boards, skirting boards, architraves, dado rails & stair balustrades (nr / lm)',
            'External decorating: smooth/textured masonry paint on render/brick elevations, external fascia/soffit boards, timber windows, and primed/gloss metalwork railings (m² / lm)',
            'Specialist commercial coatings: intumescent fire-protection paint on structural steelwork (m² by FR rating), anti-graffiti coatings, and wallcoverings / Muraspec vinyls',
            'Unlocked RICS NRM2 Work Section 29 Excel BOQ grouped by floor and room tag so you drop in your own m²/hr labour norms and trade-paint account discounts in minutes',
        ],
        sections: [
            [
                'True room heights and NBS finish splits — never flat floor-area multipliers',
                'Quick-and-dirty decorating estimates that multiply floor area by a rough factor blow up on double-height receptions, bulkhead drops, acoustic baffle ceilings, and glazed corridor walls. Your dedicated Dooza human estimator reads the architectural finish schedule, checks every room height against the reflected ceiling plan and sections, separates every paint system, and colour-codes each finish zone on your PDF so you can audit the entire floor in 2 minutes.',
            ],
            [
                '£399/mo flat for up to 10 UK decorating tenders — zero agency markups',
                'Whether you price Cat A/Cat B office fit-outs, student accommodation, schools, or housing-association cyclical works, Dooza gives you a dedicated human estimator on a flat £399/month desk (up to 10 jobs/month, cancel anytime) after a completely free (£0 upfront) first live takeoff — backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you check ceiling heights from the RCP and sections before calculating wall m²?',
                'Yes. We never guess a flat 2.4m ceiling height — every room or zone is checked against the reflected ceiling plan and sections, with any missing heights flagged on the 1-page RFI tab.',
            ],
            [
                'Do you separate doors, frames, skirting, and architraves by RICS NRM2 girth rules?',
                'Yes. General surfaces (>300mm girth) are measured in m², isolated linear surfaces (≤300mm girth such as skirtings, architraves, and frames) in linear metres (lm), and doors/windows enumerated cleanly by type and side count.',
            ],
            [
                'Will my trade paint discounts and decorator day rates stay private?',
                'Yes. Every Excel BOQ arrives with raw metric quantities and blank rate columns so your Dulux Decorator Centre, Crown, or Brewers terms and labour rates stay 100% in-house.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Send your first live UK decorating tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + NRM2 Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open nights, weekends, and through the UK Christmas shutdown?',
                'Yes. Our desk operates 24/7, 365 days a year with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
    flooring: {
        slug: 'flooring',
        path: '/takeoff/uk/flooring',
        usPath: '/takeoff/flooring',
        auPath: '/takeoff/au/flooring-tiling',
        label: 'Flooring & Tiling',
        standard: 'RICS NRM2 · BS 8203 / BS 5385 · Net m², Roll Waste & Trims',
        title: 'UK Commercial Flooring & Tiling Takeoff Service | 10-Hr BOQ | Dooza',
        description: 'Outsourced UK commercial flooring & tiling takeoffs: Altro/Polyflor sheet vinyl, coved skirting, carpet tiles, LVT, latex screed, wall/floor tiles & nosings in 10h. First job £0.',
        h1: 'Commercial Flooring & Tiling Takeoffs for UK Contractors',
        lead: 'Measuring Altro/Polyflor sheet vinyl with coved skirtings, Interface carpet tiles, LVT, ceramic wall tiling, and stair nosings across multi-floor finish plans eats your evenings. Send your floor finish plans and NBS schedules anytime — 24/7 including Christmas — and get net m², linear skirting/trim schedules, and colour-coded PDFs back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric commercial flooring and tiling takeoff markup sample showing measured floor zones',
        sampleLabel: 'Metric Flooring Takeoff Sample · NRM2 Excel Ready',
        sampleRows: [
            ['Resilient & carpet flooring', 'Altro/Polyflor vinyl, carpet tiles, LVT, resin/epoxy (m²)'],
            ['Prep, skirting & trims', 'Latex screed, liquid DPM, coved skirting, nosings (m² / lm)'],
            ['Ceramic & porcelain tiling', 'Floor & wet-room wall tiles, tanking, movement trims (m² / lm)'],
        ],
        bullets: [
            'Commercial sheet vinyl & safety flooring (Altro, Polyflor, Tarkett, Forbo) measured net in m² with 2m roll-width waste notes, hot-welded seam lengths, and cap-and-cove skirting (m² / lm)',
            'Modular carpet tiles (Interface, Milliken, Desso, Burmatex), broadloom carpet, entrance barrier matting (Gradus / Coral), and luxury vinyl tile (LVT / Amtico / Karndean) split by finish code (m²)',
            'Subfloor preparation schedules: mechanical grinding/shotblasting, surface liquid DPM, primer, 3mm–6mm smoothing compound (latex screed), and ply/underlay boarding (m²)',
            'Ceramic, porcelain & natural stone wall and floor tiling (BS 5385) with wet-room tanking membranes, adhesive/grout zones, tile trims, and expansion joints (m² / lm)',
            'Staircases & transitions: aluminium/PVC stair nosings (Gradus / Quantum), tactiles, door threshold bars, expansion cover strips, and PVC sit-on skirtings (lm / nr)',
            'Unlocked RICS NRM2 Work Section 28 Excel BOQ grouped by floor, room tag, and finish reference — ready for Causeway, Conquest, MeasureSquare cross-checks, or Excel',
        ],
        sections: [
            [
                'Every finish tag colour-coded 1:1 — zero missed wet rooms or coved skirtings',
                'Hospital, school, care-home, and office fit-out tenders routinely pack 12+ floor finish codes onto tiny 1:100 architectural plans, with cap-and-cove skirting and entrance matting hidden in the NBS text. Your dedicated Dooza human estimator matches every room against the finish schedule, separates vinyl, carpet tile, LVT, resin, screed prep, and tiling in distinct colours on your PDF, and flags any missing finish tags on a 1-page RFI tab.',
            ],
            [
                '£399/mo flat for up to 10 UK flooring tenders — keep your manufacturer rebates private',
                'Instead of paying £200–£500 per job to an estimating bureau or spending £50,000+ on an in-house estimator, test Dooza completely free (£0 upfront, no card) on your next live flooring or tiling tender. After that, it is £399/month flat for up to 10 jobs/month, cancel anytime, backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you separate floor prep (liquid DPM, latex screed, ply) from the floor finish m²?',
                'Yes. Subfloor preparation layers (liquid DPM, smoothing compound/latex screed, plywood/underlay) are broken out cleanly alongside each finish code so you can apply your exact prep rates.',
            ],
            [
                'Do you measure cap-and-cove skirting, hot-welded seams, and stair nosings?',
                'Yes. Cap-and-cove skirting, sit-on PVC skirting, door threshold strips, movement trims, and stair nosings are measured in linear metres (lm) or enumerated by tread count (nr) per RICS NRM2.',
            ],
            [
                'Do you measure both floor tiling and full-height/splashback wall tiling?',
                'Yes. Floor tiles and wall tiles are separated by tile code and wet-area elevation height (checking bathroom/WC elevations and NBS notes), including tanking membranes and edge trims.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Upload your first live UK flooring or tiling tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + NRM2 Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open over the UK Christmas and New Year shutdown?',
                'Yes. Our estimating desk runs 24/7, 365 days a year with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
    'carpentry-joinery': {
        slug: 'carpentry-joinery',
        path: '/takeoff/uk/carpentry-joinery',
        usPath: '/takeoff/framing',
        auPath: '/takeoff/au/carpentry-framing',
        label: 'Carpentry & Joinery',
        standard: 'RICS NRM2 · Work Sections 16 & 22 · C16/C24 & Doorsets',
        title: 'UK Carpentry, Framing & Joinery Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced UK 1st-fix carpentry, C16/C24 timber framing, trussed rafters & 2nd-fix joinery takeoffs: FD30/FD60 fire doorsets, skirtings & ironmongery in 10h. First job £0.',
        h1: 'Carpentry, Timber Framing & Joinery Takeoffs for UK Contractors',
        lead: 'Counting every C24 floor joist, trussed rafter, FD30S fire doorset, ironmongery pack, and MDF skirting run across a 60-page tender pack steals your evenings after site. Send your architectural, structural, and door-schedule PDFs anytime — 24/7 including Christmas — and get colour-coded PDF overlays plus an unlocked RICS NRM2 Excel BOQ back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric UK carpentry and joinery takeoff markup sample',
        sampleLabel: 'Metric Carpentry & Joinery Sample · NRM2 Excel Ready',
        sampleRows: [
            ['1st-fix structural timber', 'C16/C24 joists, Posi-Joists, trussed rafters, wall plates, OSB decking (lm / m²)'],
            ['2nd-fix doors & ironmongery', 'FD30S/FD60S fire doorsets, frames, glazing panels, ironmongery sets (nr)'],
            ['Trim, stairs & bespoke joinery', 'MDF/softwood skirting, architraves, window boards, staircases, kitchens (lm / nr)'],
        ],
        bullets: [
            '1st-fix structural carcassing: C16/C24 graded timber joists, wall plates, studwork, noggings, Posi-Joists / I-joists, trussed rafters, and structural OSB/P5 chipboard flooring (lm / m² / nr)',
            '2nd-fix internal & fire doorsets: FD30, FD30S, and FD60S timber fire doorsets cross-checked against door schedules with frame profiles, vision panels, intumescent seals, and smoke strips (nr)',
            'Full architectural ironmongery takeoffs matched door-by-door: hinges, overhead closers, Euro cylinders, lever handles, push plates, signage, and panic hardware (nr / sets)',
            'Linear 2nd-fix joinery: MDF, softwood, and hardwood skirtings, architraves, window boards, door stops, pipe casings, and boxing-in measured room by room (lm)',
            'Staircases, handrails, balustrades, acoustic timber slatted panels, reception counters, and kitchen/vanity units broken out cleanly by floor and plot/zone (nr / lm)',
            'Unlocked RICS NRM2 Work Sections 16 & 22 Excel BOQ with blank pricing columns — ready for Causeway, Conquest, Bluebeam cross-checks, or Excel while keeping your timber merchant discounts private',
        ],
        sections: [
            [
                'Every door tag and timber size cross-checked 1:1 — zero missed fire doorsets',
                'A single missed FD60S acoustic fire doorset or uncounted ironmongery pack on a commercial fit-out or residential block wipes out your joinery margin. Your dedicated Dooza human estimator cross-checks architectural floor plans against the door schedule, structural framing notes, and NBS clauses, highlights every item in colour on your PDF, and flags schedule conflicts on a 1-page RFI tab.',
            ],
            [
                '£399/mo flat for up to 10 UK carpentry tenders — keep your supplier rates private',
                'Skip £250–£600 per-job bureau fees and £50,000+ in-house estimator salaries. Test Dooza completely free (£0 upfront, no card) on your next live carpentry or joinery tender. After that, it is £399/month flat for up to 10 jobs/month, cancel anytime, backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you separate 1st-fix carcassing from 2nd-fix joinery and fire doorsets?',
                'Yes. Structural carcassing (NRM2 Section 16), 2nd-fix joinery and doorsets (NRM2 Section 22), and ironmongery are placed on separate, clearly labelled Excel tabs so you can price labour and materials cleanly.',
            ],
            [
                'Do you cross-check the door schedule against the architectural floor plans?',
                'Yes. Every door reference on the floor plan is matched against the door schedule (fire rating, leaf width, glazing, ironmongery pack). Any mismatch or missing tag is flagged on the RFI tab.',
            ],
            [
                'Do you handle residential housing plots as well as commercial fit-out joinery?',
                'Yes. We measure both multi-plot residential house types (1st-fix trusses/joists + 2nd-fix plots) and commercial office, school, healthcare, and hospitality joinery packages.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Upload your first live UK carpentry or joinery tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + NRM2 Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open over the UK Christmas and New Year shutdown?',
                'Yes. Our estimating desk runs 24/7, 365 days a year with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
    'groundworks-civils': {
        slug: 'groundworks-civils',
        path: '/takeoff/uk/groundworks-civils',
        usPath: '/takeoff/sitework',
        auPath: '/takeoff/au/earthworks-civil',
        label: 'Groundworks & Civils',
        standard: 'RICS NRM2 / CESMM4 · Cut & Fill m³, Drainage & Paving',
        title: 'UK Groundworks, Drainage & Civils Takeoff | 10-Hr BOQ | Dooza',
        description: 'Outsourced UK groundworks & civils takeoffs: bulk cut/fill, muck-away m³, foul/stormwater drainage, manholes, attenuation crates, MOT Type 1 & tarmac/paving in 10h. First job £0.',
        h1: 'Groundworks, Drainage & Civils Takeoffs for UK Contractors',
        lead: 'Underestimating muck-away volumes, deep drainage trenches, or MOT Type 1 sub-base depth can sink a groundworks contract in week one. Send your civil, topographical, and drainage PDFs anytime — 24/7 including Christmas — and get bank/bulked cut-fill volumes (m³), drainage runs by depth band (lm), manhole schedules (nr), and colour-coded PDFs back in 10 hours. First live tender £0.',
        sampleImg: '/takeoff-au/plan-steel-markup.webp',
        sampleAlt: 'Colour-coded metric UK groundworks, drainage, and civils takeoff markup sample',
        sampleLabel: 'Metric Groundworks & Civils Sample · NRM2 / CESMM4 Ready',
        sampleRows: [
            ['Bulk earthworks & muck-away', 'Topsoil strip, cut & fill balance, reduced-level dig, spoil disposal (m³)'],
            ['Foul & storm drainage', '110mm–300mm pipes by depth band, manholes, gullies, attenuation crates (lm / nr)'],
            ['External works & paving', 'MOT Type 1 sub-base, kerbs (BS 7263), tarmacadam, block paving, fencing (m² / lm)'],
        ],
        bullets: [
            'Site clearance, topsoil strip (m² / m³), reduced-level excavation, bulk cut-and-fill volumes from existing vs proposed levels, and off-site muck-away / disposal volumes (m³)',
            'Foul and surface water drainage runs (110mm, 150mm, 225mm, 300mm uPVC / vitrified clay / concrete) measured in linear metres (lm) split by NRM2/CESMM4 depth bands with granular bed and surround',
            'Precast concrete manholes, plastic inspection chambers, trapped road gullies, ACO linear channel drains, petrol interceptors, and cellular soakaway / attenuation crates (nr / m³)',
            'Service trenches & ducting (electric, water, gas, telecoms) with marker tape, sand blinding, and backfill schedules separated cleanly from drainage trenches (lm)',
            'External works & hard landscaping: Type 1 / 6F2 sub-base, concrete/granite kerbs & edgings (BS 7263), tarmacadam binder/surface courses, Marshalls block paving, tactile paving, and bollards (m² / lm / nr)',
            'Unlocked RICS NRM2 (Sections 5, 34 & 35) / CESMM4 Excel BOQ with blank pricing columns — ready for Causeway, Conquest, Candy, or Excel while keeping your plant and tip rates private',
        ],
        sections: [
            [
                'Depth bands, invert levels, and muck-away checked 1:1 — zero guesswork on dig rates',
                'Groundworks pricing lives or dies on excavation depth bands, trench support, and whether spoil stays on site or goes to tip. Your dedicated Dooza human estimator reads every drainage invert level, topographical contour, and external works detail, colour-codes every zone on your PDF, and logs any missing levels or soil-investigation assumptions on a 1-page RFI tab.',
            ],
            [
                '£399/mo flat for up to 10 UK groundworks tenders — keep your plant & tip rates private',
                'Avoid £300–£750 per-job bureau fees and bottlenecks when three civils tenders land on the same Friday. Test Dooza completely free (£0 upfront, no card) on your next live groundworks or drainage tender. After that, it is £399/month flat for up to 10 jobs/month, cancel anytime, backed by our 100% refund + £80 cash penalty guarantee.',
            ],
        ],
        faq: [
            [
                'Do you split drainage pipe runs by diameter and invert depth band?',
                'Yes. Foul and surface water pipes are grouped by pipe diameter and standard NRM2/CESMM4 trench depth bands (e.g., <1.5m, 1.5–3.0m, >3.0m) with pipe bedding and backfill separated.',
            ],
            [
                'Do you measure manholes, inspection chambers, and attenuation tanks separately?',
                'Yes. Every manhole and inspection chamber is enumerated with its cover level, invert level, depth to invert, and chamber diameter, alongside attenuation crate m³ and geotextile/geomembrane m².',
            ],
            [
                'Can you deliver quantities aligned to either RICS NRM2 or CESMM4?',
                'Yes. Tell us which format your tender uses when you upload your drawings and we structure the unlocked Excel BOQ tabs accordingly.',
            ],
            [
                'How does the £0 first takeoff and £80 mistake penalty guarantee work?',
                'Upload your first live UK groundworks or civils tender completely free (£0 upfront, no card) and inspect the colour-coded PDF + Excel BOQ in 10 hours. After that, our flat desk is £399/month for up to 10 jobs/month, cancel anytime. Catch a missed measurement or scale error on any paid job and we refund 100% of that job plus pay you £80 cash.',
            ],
            [
                'Are you open over the UK Christmas and New Year shutdown?',
                'Yes. Our estimating desk runs 24/7, 365 days a year with the same 10-hour turnaround and zero holiday surcharges.',
            ],
        ],
    },
};

