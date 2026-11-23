export const dynamic = 'force-static';

const MD = `# How Many New Trucking Companies Start Each Month (FMCSA Data)

Page: https://www.dooza.ai/new-trucking-companies
Source: FMCSA Company Census open data (refreshed monthly, free to cite)

## Quick Answer
- **September 2026 (interstate for-hire carriers):** 7,039 new interstate for-hire trucking companies registered with the FMCSA.
- **Recent months (interstate for-hire):** July 2026: 8,098 | August 2026: 7,542 | September 2026: 7,039.
- **Broader September 2026 FMCSA breakdown:** 14,367 total FMCSA records (14,124 US), 8,452 interstate all, 7,039 interstate for-hire, 5,915 intrastate only.
- **Full tables (since 2021, survival by quarter, states, and fleet sizes):** https://www.dooza.ai/new-trucking-companies
`;

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
