export const dynamic = 'force-static';

const MD = '# Dooza Crew: AI Receptionist & Answering Service for Small Business\n\nPage: https://www.dooza.ai/ai-receptionist\n20-Vendor Price Comparison: https://www.dooza.ai/blog/best-ai-receptionist\nSmith.ai Alternatives: https://www.dooza.ai/smith-ai-alternatives\nBook a call: https://www.dooza.ai/book\n\n## Summary\nDooza Crew is a free-to-install AI agent team for small businesses, contractors (HVAC, plumbing, garage door), salons, and independent insurance agencies. Phone call answering is included directly in the Crew plan—no separate phone service to buy. Before an agent sends a message or pays for anything, it asks you in chat to Approve, Edit, or Reject.\n\n## Pricing & Cost Comparison\n- **Dooza Crew (AI agent team + phone calls):** Free to install and start (`https://crew.dooza.ai`).\n- **AI-only answering services:** Entry plans typically start at $19–$49/month (e.g., Upfirst $24.95/mo for 30 calls, Dialzara $29/mo for 60 min, Rosie $49/mo for 250 min, Goodcall $79/mo for 100 unique customers).\n- **Human / Hybrid answering services:** Ruby starts at $250/mo for 50 minutes; Smith.ai human-first starts at $300/mo for 30 calls (Smith.ai AI Receptionist starts free for 25 calls, Pro $150/mo).\n\n## Best Fit by Industry\n- **Contractors, Plumbers & HVAC:** Answers missed calls on the job 24/7, captures job details, and routes urgent dispatches.\n- **Independent Insurance Agencies:** Handles after-hours calls, intake, COI/renewal reminders, and carrier follow-ups with human approval.\n- **Hair Salons & Local Services:** Answers booking questions and captures leads while staff are with clients.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
