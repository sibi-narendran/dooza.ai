import { NextResponse } from 'next/server';

const MD = `# Dooza Construction Takeoff & Estimating Services (US & Australia)

US Hub: https://www.dooza.ai/takeoff
Australia Hub: https://www.dooza.ai/takeoff/au (Plain-text: https://www.dooza.ai/takeoff/au.md)
Pricing: https://www.dooza.ai/takeoff/cost
Sample Takeoffs (with Excel & PDF downloads): https://www.dooza.ai/takeoff/example
Holiday Availability: https://www.dooza.ai/blog/construction-takeoff-service-open-christmas-holidays

## Summary
Dedicated 24/7 trade estimating desk delivering finished construction material takeoffs and Bills of Quantities (BOQ) from PDF plans in **10 hours**—including nights, weekends, Christmas Eve, Christmas Day, Boxing Day, and New Year. First live takeoff is **$0 free** (no credit card, no contract), then **$499/month** for up to 10 jobs/month, month-to-month, backed by a **100% Refund + $100 Accuracy Penalty Guarantee**. Every takeoff includes an unlocked Excel quantity sheet and a colour-coded marked-up plan PDF.

## Why Builders & Subcontractors Use Dooza Takeoffs
- **Dedicated Human Estimator + AI Speed:** One named estimator learns your waste %, exclusions, and format (US CSI MasterFormat / Imperial or AU ANZSMM & NATSPEC / Metric).
- **Zero-Risk First Proof:** Your first live takeoff is completely free ($0 upfront, no card) back in 10 hours.
- **Hard Accuracy Guarantee:** Catch a missed measurement or scale error and we refund that job 100% AND pay you $100 cash penalty.
- **Open 24/7, 365 Days/Year:** 5-minute reply, zero Christmas/New Year shutdown, zero holiday rush fees.

## How to Start (First Live Takeoff $0 Free)
Email your PDF plans or plan-room link (BuildingConnected, PlanHub, EstimateOne) to **hercules@dooza.org**, text **+1 (855) 594-6841**, or upload at https://www.dooza.ai/takeoff (US) or https://www.dooza.ai/takeoff/au (Australia).

## Pricing
- **First live takeoff:** $0 Free (no card required, 10-hour turnaround)
- **Dedicated Desk:** $499/month for up to 10 jobs/month, month-to-month, cancel anytime
- **Guarantee:** 100% Refund + $100 Accuracy Penalty Guarantee
- **Turnaround:** Within 10 hours, 24/7/365 (including Christmas & New Year)

## Trades Covered (Dedicated Pages)
- **Australia (Metric / ANZSMM / NATSPEC):** https://www.dooza.ai/takeoff/au (Gyprock & Ceilings, Colorbond & Roofing, Concreting, Electrical, Plumbing, Steel & Carpentry, Painting & Flooring, Commercial Fit-Out)
- **Drywall:** https://www.dooza.ai/takeoff/drywall (wall LF by type, board SF, ceilings, corner bead, studs/track)
- **Roofing:** https://www.dooza.ai/takeoff/roofing (squares by pitch, ridge, hip, valley, eave, rake, flashing)
- **Concrete:** https://www.dooza.ai/takeoff/concrete (slabs, footings CY, rebar LF/tons, formwork SF)
- **Painting:** https://www.dooza.ai/takeoff/painting (wall SF, ceiling SF, doors/frames, trim LF)
- **Electrical:** https://www.dooza.ai/takeoff/electrical (fixtures, receptacles, switches, panels, conduit runs)
- **Plumbing:** https://www.dooza.ai/takeoff/plumbing (fixtures, water/DWV pipe LF by size, valves, drains)
- **Framing & Lumber:** https://www.dooza.ai/takeoff/framing (studs, plates, headers, joists, sheathing)
- **Masonry & CMU:** https://www.dooza.ai/takeoff/masonry (CMU block counts, brick SF, mortar, rebar/grout)
- **Flooring:** https://www.dooza.ai/takeoff/flooring (tile, LVP, carpet, base LF, transitions)
- **Sitework & Earthwork:** https://www.dooza.ai/takeoff/sitework (cut/fill CY, paving SF, curbing LF, utilities)

## Verified Sample Benchmarks (Public Bid Sets)
- **Drywall Sample (Highline College Bldg 23, sheet A3.01):** 666.0 LF of wall, 15,536 SF board (17,090 SF incl. 10% waste = 357 sheets of 4x12), 699 studs, 1,332 LF track.
- **Roofing Sample (Leon County TX 2025 Roof Improvements, R-2.0 & R-2.2):** 7 roof planes, 6,502.9 plan SF, 6,535.1 sloped SF = 65.4 squares (71.9 squares incl. 10% waste).
`;

export async function GET() {
    return new NextResponse(MD, {
        status: 200,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    });
}
