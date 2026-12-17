export const dynamic = 'force-static';

const MD = '# Best Construction Takeoff Services (Dec 2026)\n\nPage: https://www.dooza.ai/best-construction-takeoff-services\nUpload First Free Plan (US): https://www.dooza.ai/takeoff\nAustralia (ANZSMM Metric): https://www.dooza.ai/takeoff/au\nUK (RICS NRM2 Metric): https://www.dooza.ai/takeoff/uk\nFree Unlocked BoQ Excel Templates: https://www.dooza.ai/takeoff/templates\n\n## Quick Answer\nDooza provides flat-rate outsourced construction takeoffs from PDF plans in 10 hours (24/7): first live plan $0 free (no card), then $499/month flat for up to 10 jobs/month (~$50/job; £399/mo UK), cancel anytime, backed by a 100% refund + $100 accuracy penalty guarantee. Deliverables: unlocked Excel quantity sheet + colour-coded marked-up PDF.\n\n## 2026 Published Price Comparison\n- **Dooza:** 1st live plan $0 free, then $499/mo flat (up to 10 jobs/mo, ~$50/job), 10h 24/7 turnaround.\n- **Construct Estimates:** $50 small, $199–$500 mid-sized, $800+ large projects (quote per project).\n- **Maverick Takeoff Solutions:** Commercial flooring $0.0125/SF ($125 project minimum).\n- **BackOfficePro:** From $7/hour (hourly after estimate).\n- **Pro Estimating Services / Takeofix / Total Takeoffs:** Custom quote per project.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
