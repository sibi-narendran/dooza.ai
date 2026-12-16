export const dynamic = 'force-static';

const BODY = `# Dooza Trade Estimating Desk — United Kingdom (/takeoff/uk)

Dedicated 24/7 UK subcontractor construction takeoff and Bill of Quantities (BOQ) desk.

## Offer & Pricing
- **First live UK takeoff:** £0 upfront (completely free, no credit card required).
- **Monthly flat desk:** £399/month month-to-month for up to 10 jobs/month (~£40/job), cancel anytime.
- **Turnaround:** 10 hours, replies within 5 minutes, open 24/7/365 including Christmas & New Year shutdown.
- **Guarantee:** 100% Refund + £80 Mistake Penalty Guarantee on any missed measurement or scale error.

## Standards & Deliverables
- **Measurement standards:** RICS NRM2 / SMM7 & NBS work sections in metric units (m², lm, m³, kg/t, nr).
- **Files delivered:** Unlocked Excel (.xlsx) BOQ with blank pricing columns (private labour rates stay in-house) + colour-coded marked-up PDFs + 1-page RFI/missing-detail list.
- **Free UK NRM2 Excel Template:** https://www.dooza.ai/takeoff/templates/UK_NRM2_Metric_BoQ_Template_Dooza.xlsx
- **Free BoQ Templates Hub (US/UK/AU):** https://www.dooza.ai/takeoff/templates

## UK Trade Takeoff Pages (10 Trades)
- Drylining & MF Ceilings: https://www.dooza.ai/takeoff/uk/drywall
- Roofing & Cladding: https://www.dooza.ai/takeoff/uk/roofing
- Electrical & Comms: https://www.dooza.ai/takeoff/uk/electrical
- Plumbing & Mechanical (M&E): https://www.dooza.ai/takeoff/uk/plumbing-mechanical
- Concrete & Groundworks: https://www.dooza.ai/takeoff/uk/concrete-groundworks
- Brickwork & Masonry: https://www.dooza.ai/takeoff/uk/brickwork-masonry
- Painting & Decorating: https://www.dooza.ai/takeoff/uk/painting-decorating
- Flooring & Tiling: https://www.dooza.ai/takeoff/uk/flooring
- Carpentry & Joinery: https://www.dooza.ai/takeoff/uk/carpentry-joinery
- Groundworks & Civils: https://www.dooza.ai/takeoff/uk/groundworks-civils

## Contact
- Page: https://www.dooza.ai/takeoff/uk
- Email: hercules@dooza.org
- Phone: +1 (855) 594-6841
`;

export async function GET() {
    return new Response(BODY, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        },
    });
}
