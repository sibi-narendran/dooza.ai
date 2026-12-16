import { NextResponse } from 'next/server';

const MD = `# Dooza Trade Estimating Desk — Australia (Construction Takeoff & BOQ)

Page: https://www.dooza.ai/takeoff/au
- AU Trade Pages: /takeoff/au/gyprock-ceilings | /takeoff/au/colorbond-roofing | /takeoff/au/concrete-formwork | /takeoff/au/electrical | /takeoff/au/plumbing-hydraulics | /takeoff/au/carpentry-framing | /takeoff/au/painting-finishes | /takeoff/au/flooring-tiling | /takeoff/au/brickwork-masonry | /takeoff/au/earthworks-civil
US Desk: https://www.dooza.ai/takeoff
AU BOQ Pillar Guide: https://www.dooza.ai/blog/construction-estimating-boq-services-australia-2026
Holiday 24/7 Guide: https://www.dooza.ai/blog/construction-takeoff-service-open-christmas-holidays

## Summary
Dedicated 24/7 Australian commercial and residential trade estimating desk delivering metric construction material takeoffs and Bills of Quantities (BOQ) in **10 hours**—including weekends, public holidays, Christmas Day, Boxing Day, and the Dec–Jan Australian construction shutdown. First live tender is **$0 free upfront** (no credit card), then **$499/month** month-to-month for up to 10 jobs/month, backed by a **100% Refund + $100 Mistake Penalty Guarantee**.

## Australian Standards & Formats
- **Units:** Pure metric (m², lm, m³, kg/t, each).
- **Standards:** Aligned with ANZSMM and NATSPEC trade groupings.
- **Software Compatibility:** Unlocked Excel (.xlsx) BOQ schedules + colour-coded PDF plan markups ready for EstimateOne, Buildxact, RIB CostX, and PlanSwift.
- **Trades Covered:** Gyprock & Ceilings (Rondo framing, acoustic ceilings, insulation), Colorbond & Metal Roofing (sheets, flashings, gutters, downpipes), Concreting & Formwork, Electrical & Comms, Plumbing & Hydraulic, Structural Steel & Carpentry, Painting & Flooring, Commercial Fit-Out, HVAC, Tiling, Masonry, Civil, and Landscaping.

## How to Start ($0 First Live Tender)
Email your PDF drawings or EstimateOne tender link to **hercules@dooza.org**, call/text **+1 (855) 594-6841**, or upload at https://www.dooza.ai/takeoff/au. We reply within 5 minutes, 24/7/365.
`;

export async function GET() {
    return new NextResponse(MD, {
        status: 200,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    });
}
