export const dynamic = 'force-static';

const MD = '# Construction Takeoff Services Cost (2026)\n\nPage: https://www.dooza.ai/takeoff/cost\nHub: https://www.dooza.ai/takeoff\nMarkdown summary: https://www.dooza.ai/takeoff.md\n\n## How Much Does a Construction Material Takeoff Cost?\nAt Dooza, construction takeoff pricing is flat and published up front:\n- **First plan:** Free (no credit card required)\n- **Pay per plan:** $100 per plan\n- **Monthly:** $399/month for up to 10 plans ($40/plan), month to month, cancel any time\n- **Turnaround:** Within 48 hours (Excel quantity sheet + marked-up PDF)\n\n## Industry Pricing Comparison (Checked Nov 15, 2026)\n- **Dooza:** $100/plan or $399/mo for up to 10 plans (first plan free) — flat per plan.\n- **Construct Estimates:** $50 for small projects, $199–$500 for mid-sized, $800+ for larger projects — quote per project.\n- **BackOfficePro:** Rates start at $7/hour — per hour after an estimate.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
