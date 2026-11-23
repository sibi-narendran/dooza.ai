// Plain-text (markdown) copy of /sales for AI assistants and retrieval bots.
export const dynamic = 'force-static';

export function GET() {
    const md = `# Dooza for Sales (AI Sales Team)

Page: https://www.dooza.ai/sales

## Summary
Done-for-you AI sales team that operates LinkedIn prospecting, cold email outreach, verified B2B lead research, and inbound speed-to-lead phone/text follow-ups.

## How it works
- Human approval gate: Every LinkedIn DM, cold email, and follow-up pauses for your Approve, Edit, or Reject in chat before anything sends.
- Dedicated workspace: Each agent runs in its own private computer and browser with human-paced limits.
- Capabilities:
  - LinkedIn Prospector & DM Assistant
  - Email Outreach & Follow-Up Operator (Gmail, Outlook, or dedicated inbox)
  - Verified B2B Lead Researcher
  - Inbound Speed-to-Lead & Phone Setter

## How to start
- Text +1 (855) 594-6841 (sms:+18555946841) — no sign-up needed.
- Or install Dooza Crew (free to use): https://crew.dooza.ai
- Or book a free 30-minute scoping call: https://www.dooza.ai/book
`;
    return new Response(md, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
