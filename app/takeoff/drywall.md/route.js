export const dynamic = 'force-static';

const MD = '# Drywall Takeoff & Estimating Services — Dooza\n\nPage: https://www.dooza.ai/takeoff/drywall\nSample Excel & Marked-up PDF: https://www.dooza.ai/takeoff/example\n\n- **Price:** First plan free, then $100/plan or $399/mo (up to 10 plans).\n- **Turnaround:** Within 48 hours.\n- **Included:** Wall LF by wall type and height, board SF (1/2", 5/8" Type X, moisture resistant) with waste factor, ceilings, soffits, corner bead, J-trim, studs, and track.\n- **Public Sample Benchmark (Highline College Bldg 23, A3.01):** 666.0 LF wall, 15,536 SF board (357 sheets of 4x12 incl. 10% waste), 699 studs, 1,332 LF track.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
