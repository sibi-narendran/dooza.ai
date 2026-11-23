export const dynamic = 'force-static';

const MD = `# AI Workflow Automation & AI Agents for Law Firms (Dooza Crew)

Page: https://www.dooza.ai/ai-agents-for-law-firms
App: https://crew.dooza.ai
Book a call: https://www.dooza.ai/book

## Quick Answer
- **What Dooza Crew does for law firms:** Six dedicated AI agents for small law firms and solo attorneys: Intake agent, Updates agent, Documents & signatures agent, Records requests agent, Docket agent, and Billing follow-up agent.
- **How it works:** Each agent has its own computer and browser, works 24/7, passes work to the other agents, and asks a lawyer to tap Approve before anything is sent. No legal advice, signatures, or court filing.
- **Price:** Free to install the app and start (\`https://crew.dooza.ai\`). Phone call answering is included in Dooza Crew.
`;

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
