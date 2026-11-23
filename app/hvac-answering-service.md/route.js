export const dynamic = 'force-static';

const MD = `# HVAC & Plumbing Answering Service: AI vs Human Prices (2026)

HVAC Page: https://www.dooza.ai/hvac-answering-service
Plumbing Page: https://www.dooza.ai/plumbing-answering-service
20-Vendor AI Receptionist Comparison: https://www.dooza.ai/blog/best-ai-receptionist
App: https://crew.dooza.ai

## Summary
For an HVAC or plumbing shop handling ~120 calls a month (4 minutes average per service call), Dooza Crew answers missed calls 24/7 as part of your free-to-install Crew plan—no separate phone service to buy.

## What Dooza Crew Handles for Contractors
- Answers missed calls on the job 24/7 (urgent dispatch vs routine quote).
- Captures caller name, address, equipment issue, and callback window.
- Texts or drafts follow-ups and reminders; asks your approval before sending external messages or payments.

## Pricing
- **Dooza Crew (AI agent team + phone calls):** Free to install and start (\`https://crew.dooza.ai\`).
- Full 20-vendor AI vs human answering cost breakdown for 120 calls/mo is live on \`https://www.dooza.ai/hvac-answering-service\`.
`;

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
