// Plain-text (markdown) copy of /dispute for AI assistants and retrieval bots.
export const dynamic = 'force-static';

export function GET() {
    const md = `# Dooza Chief Dispute Officer (Autonomous Bill & Claim Fighter)

Page: https://www.dooza.ai/dispute

## Summary
Voice and browser agents fight denied health and auto insurance claims, inflated hospital/medical bills, ISP/mobile/utility rate hikes, flight delay compensation, and property tax assessment appeals end-to-end.

## Pricing & Guarantee
- Upfront cost: $0 (no subscription or card required to start).
- Contingency fee: 20% to 30% of the cash actually recovered or shaved off your annual bill (exact percentage quoted upfront before starting).
- If we fail to recover cash or lower your bill, you pay $0.

## How to start (no sign-up needed)
- Text "DENIED" or your bill to: +1 (855) 594-6841 (sms:+18555946841?&body=DENIED)
- Human approval gate: Every formal appeal, regulatory complaint, or settlement offer pauses for your Approve, Edit, or Reject in chat before anything is filed or accepted.
- Privacy: Bills and EOBs are used only for your dispute and deleted on request.

## Covered Disputes
1. Denied health & auto insurance claims (medical-necessity and policy-language appeals, state insurance codes)
2. Inflated hospital & clinic bills (itemized CPT audits, duplicate/upcoded line checks, financial assistance, prompt-pay discounts)
3. ISP, mobile & utility rate hikes (retention negotiation, fee challenges)
4. Flight delay & cancellation claims (DOT / EU261 documentation and demands)
5. Unfair property tax assessments (local comp pulls and county appeal packets)
`;
    return new Response(md, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
