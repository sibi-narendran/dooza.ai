import { NextResponse } from 'next/server';

const MD = `# Drywall Takeoff & Estimating Services — Dooza

Page: https://www.dooza.ai/takeoff/drywall
US Hub: https://www.dooza.ai/takeoff | AU Hub: https://www.dooza.ai/takeoff/au
Sample Excel & Marked-up PDF: https://www.dooza.ai/takeoff/example

- **Price:** First live takeoff $0 free (no card), then $499/month for up to 10 jobs/month, month-to-month (100% Refund + $100 Accuracy Penalty Guarantee).
- **Turnaround:** Within 10 hours, open 24/7/365 (including Christmas & New Year, 5-minute reply).
- **Included:** Wall LF by wall type and height, board SF (1/2", 5/8" Type X, moisture resistant) with waste factor, ceilings, soffits, corner bead, J-trim, studs, and track.
- **Public Sample Benchmark (Highline College Bldg 23, A3.01):** 666.0 LF wall, 15,536 SF board (357 sheets of 4x12 incl. 10% waste), 699 studs, 1,332 LF track.
- **Start:** Email PDF plans to hercules@dooza.org or text +1 (855) 594-6841.
`;

export async function GET() {
    return new NextResponse(MD, {
        status: 200,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    });
}
