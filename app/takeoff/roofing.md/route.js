import { NextResponse } from 'next/server';

const MD = `# Roofing Takeoff & Estimating Services — Dooza

Page: https://www.dooza.ai/takeoff/roofing
US Hub: https://www.dooza.ai/takeoff | AU Hub: https://www.dooza.ai/takeoff/au
Sample Excel & Marked-up PDF: https://www.dooza.ai/takeoff/example

- **Price:** First live takeoff $0 free (no card), then $499/month for up to 10 jobs/month, month-to-month (100% Refund + $100 Accuracy Penalty Guarantee).
- **Turnaround:** Within 10 hours, open 24/7/365 (including Christmas & New Year, 5-minute reply).
- **Included:** Roof area in squares by plane and pitch, ridge, hip, valley, eave, rake, flashing lengths, and penetrations measured from construction drawings.
- **Public Sample Benchmark (Leon County TX 2025 Roof Improvements):** 7 planes, 6,502.9 plan SF, 6,535.1 sloped SF = 65.4 squares (71.9 squares incl. 10% waste).
- **Start:** Email PDF plans to hercules@dooza.org or text +1 (855) 594-6841.
`;

export async function GET() {
    return new NextResponse(MD, {
        status: 200,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    });
}
