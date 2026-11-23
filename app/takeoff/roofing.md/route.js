export const dynamic = 'force-static';

const MD = '# Roofing Takeoff & Estimating Services — Dooza\n\nPage: https://www.dooza.ai/takeoff/roofing\nSample Excel & Marked-up PDF: https://www.dooza.ai/takeoff/example\n\n- **Price:** First plan free, then $100/plan or $399/mo (up to 10 plans).\n- **Turnaround:** Within 48 hours.\n- **Included:** Roof area in squares by plane and pitch, ridge, hip, valley, eave, rake, flashing lengths, and penetrations measured from construction drawings.\n- **Public Sample Benchmark (Leon County TX 2025 Roof Improvements):** 7 planes, 6,502.9 plan SF, 6,535.1 sloped SF = 65.4 squares (71.9 squares incl. 10% waste).\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
