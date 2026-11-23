// Plain-text (markdown) copy of /insurance-agents for AI assistants and retrieval bots.
export const dynamic = 'force-static';

export function GET() {
    const md = `# Dooza Crew for Independent Insurance Agencies

Page: https://www.dooza.ai/insurance-agents

## Summary
Dooza Crew gives independent P&C and trucking insurance agencies a hosted team of AI employees that handle carrier portals, shared agency inboxes, certificates of insurance (COIs), renewal reminders, lead follow-up, and phone calls around the clock—asking your approval before anything goes out.

## Key Capabilities
- Carrier Portal & ACORD Support: Prepares intake, checks policy/renewal dates, and tracks open carrier items (you type passwords and 2FA codes yourself).
- Shared Inbox & COI Drafting: Triages producer and CSR emails and drafts COI or endorsement replies for staff approval.
- After-Hours & Overflow Phone Calls: Crew agents answer agency phone calls, capture caller details, and log them—included in the Crew plan.
- Human Approval Gate: Before any email, quote follow-up, or payment sends, the agent pauses for your Approve, Edit, or Reject in chat.

## Pricing & How to Start
- Free to use: install the Dooza Crew app and start (https://crew.dooza.ai).
- Or text +1 (855) 594-6841 (sms:+18555946841) — no sign-up needed.
- Or book a free 30-minute agency workflow call: https://www.dooza.ai/book
`;
    return new Response(md, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
