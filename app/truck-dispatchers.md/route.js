export const dynamic = 'force-static';

const MD = `# AI Employees for Truck Dispatchers | Dooza Crew

Page: https://www.dooza.ai/truck-dispatchers
App: https://crew.dooza.ai
Book a call: https://www.dooza.ai/book

## Summary
Dooza Crew gives independent truck dispatchers and dispatch services AI employees that work 24/7 in their own browser and computer, while you keep final approval before anything goes out.

## What the Dispatch Crew Handles
- **Load boards:** Searches load boards for freight matching your trucks and lanes; you book the loads.
- **Broker inbox & rate cons:** Sorts broker emails and copies rate confirmations into your load sheet.
- **Invoicing:** Compiles invoice packets (rate con + POD) and drafts the invoice email for your approval.
- **New brokers & compliance:** Finds and follows up with new brokers and tracks carrier insurance and authority dates.
- **Phone calls:** Answers carrier and broker calls, included in the Crew plan.

## Pricing
Free: install the Dooza Crew app (\`https://crew.dooza.ai\`) and start. Unlimited users and agents.
`;

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
