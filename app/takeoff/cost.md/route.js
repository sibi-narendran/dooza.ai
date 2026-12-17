import { NextResponse } from 'next/server';

const MD = `# Construction Takeoff Services Cost (2026)

Page: https://www.dooza.ai/takeoff/cost
US Hub: https://www.dooza.ai/takeoff
Australia Hub: https://www.dooza.ai/takeoff/au
Markdown summary: https://www.dooza.ai/takeoff.md

## How Much Does a Construction Material Takeoff Cost?
At Dooza, construction takeoff pricing is flat and published up front:
- **First live takeoff:** $0 Free (no credit card required, 10-hour turnaround)
- **Single job:** Ask for a quote for your plan set.
- **Dedicated Trade Estimating Desk:** $499/month for up to 10 jobs/month ($99.80 each at five jobs or $49.90 each at ten), month-to-month, cancel anytime
- **Accuracy Guarantee:** 100% Refund + $100 Mistake Penalty Guarantee
- **Turnaround:** Within 10 hours, open 24/7/365 (including Christmas & New Year, zero holiday rush fees)

## Industry Pricing Comparison
- **Dooza Trade Estimating Desk:** $0 first live takeoff, then an optional $499/mo plan for up to 10 jobs/month (10-hour turnaround, 24/7, Excel + colour-marked PDF).
- **Construct Estimates:** $50 for small projects, $199–$500 for mid-sized, $800+ for larger projects — quote per project.
- **BackOfficePro:** Rates start at $7/hour — per hour after an estimate.
- **Traditional Estimating Bureaus (US & AU):** Typically $1,500–$3,000+/month retainers or $200–$800+ per trade package with 3–5 business day turnarounds.
`;

export async function GET() {
    return new NextResponse(MD, {
        status: 200,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    });
}
