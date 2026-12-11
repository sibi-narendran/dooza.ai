export const dynamic = 'force-static';

const MD = '# 11 Best Gorgias Alternatives & Competitors (Dec 2026)\n\nPage: https://www.dooza.ai/gorgias-alternatives\nDone-for-You Support: https://www.dooza.ai/customer-support-automation-agency\n\n## Summary\nTeams leave Gorgias because of per-ticket overage fees ($0.36–$0.40/ticket) and separate AI Agent interaction fees ($0.85–$1.00/extra interaction).\n\n## Top Gorgias Alternatives\n- **Dooza Crew (Free to use) / Dooza Support:** AI agents triage your inbox, draft replies from your refund/order policy, and ask your approval before sending—works inside Gmail, Shopify Inbox, or an existing lower-tier Gorgias plan.\n- **Richpanel:** Shopify-native helpdesk with seat pricing (Pro $59/agent/mo billed annually), no per-ticket fees, AI included.\n- **Re:amaze:** Budget ecommerce helpdesk from $29/member/mo or $59 flat (500 conversations).\n- **Help Scout:** Email-first helpdesk, free for up to 5 users; AI Answers $0.75/resolution.\n- **Zendesk / Front:** Seat-based multi-channel helpdesks for larger teams.\n- **Shopify Inbox:** Free live chat for small Shopify stores.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
