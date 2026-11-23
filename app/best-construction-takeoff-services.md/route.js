export const dynamic = 'force-static';

const MD = '# Best Construction Takeoff Services (Nov 2026)\n\nPage: https://www.dooza.ai/best-construction-takeoff-services\nUpload First Free Plan: https://www.dooza.ai/takeoff\n\n## Quick Answer\nDooza provides flat-rate outsourced construction takeoffs from PDF plans within 48 hours: first plan free (no card), then $100/plan or $399/month for up to 10 plans ($40/plan). Deliverables: Excel quantity sheet + colour-coded marked-up PDF.\n\n## 2026 Published Price Comparison\n- **Dooza:** First plan free, then $100/plan or $399/mo (up to 10 plans), 48h turnaround.\n- **Construct Estimates:** $50 small, $199–$500 mid-sized, $800+ large projects (quote per project).\n- **Maverick Takeoff Solutions:** Commercial flooring $0.0125/SF ($125 project minimum).\n- **BackOfficePro:** From $7/hour (hourly after estimate).\n- **Pro Estimating Services / Takeofix / Total Takeoffs:** Custom quote per project.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
