export const dynamic = 'force-static';

const MD = '# Concrete Takeoff & Estimating Services — Dooza\n\nPage: https://www.dooza.ai/takeoff/concrete\n\n- **Price:** First plan free, then $100/plan or $399/mo (up to 10 plans).\n- **Turnaround:** Within 48 hours.\n- **Included:** Slabs-on-grade, elevated slabs, continuous and spread footings (cubic yards), rebar LF and tonnage by bar size, wire mesh, and formwork contact SF in Excel + marked-up PDF.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
