export const dynamic = 'force-static';

const MD = `# Customer Service Outsourcing for Small Business (2026 Costs & Models)

Page: https://www.dooza.ai/customer-service-outsourcing
App: https://crew.dooza.ai
Book a call: https://www.dooza.ai/book

## Quick Answer
- **Four models in 2026:** (1) Call center / BPO, (2) Dedicated remote human agent, (3) Managed AI-plus-human service, (4) Self-serve AI software.
- **Typical 2026 human agent costs:** ~$6–$14/hour offshore, ~$9–$18/hour nearshore, ~$22–$45/hour onshore, or ~$0.75–$7 per ticket on per-ticket plans.
- **2026 AI-plus-human option (Dooza Managed):** $200/month with the first 7 days free—AI drafts every reply and a human reviews it, handling email, chat, social, and phone around the clock. Or use Dooza Crew (free to install and start at \`https://crew.dooza.ai\`).
`;

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
