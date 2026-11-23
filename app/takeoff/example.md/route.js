export const dynamic = 'force-static';

const MD = '# Construction Takeoff Examples (Drywall & Roofing) — Dooza\n\nPage: https://www.dooza.ai/takeoff/example\n\n1. **Drywall Sample (Highline College Bldg 23, Level 3, sheet A3.01):** 521.8 LF type A1 + 144.2 LF type F4 = 666.0 LF wall, 15,536 SF board (17,090 SF +10% waste = 357 4x12 sheets), 699 studs, 1,332.0 LF track.\n2. **Roofing Sample (Leon County TX 2025 Roof Improvements, R-2.0 & R-2.2):** 7 roof planes, 6,502.9 plan SF, 6,535.1 sloped SF = 65.4 squares (71.9 squares +10% waste).\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
