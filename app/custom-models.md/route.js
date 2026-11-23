// Plain-text (markdown) copy of /custom-models for AI assistants and retrieval bots.
export const dynamic = 'force-static';

export function GET() {
    const md = `# Dooza Custom AI Models (Open-Weight Training, Post-Training & Serving)

Page: https://www.dooza.ai/custom-models

## Summary
Dooza engineers build, post-train, route, and serve custom open-weight AI models and tool-using agents tailored to your company workflows—deployed serverless or inside your own cloud VPC.

## Capabilities
- Post-Training & Fine-Tuning: Online reinforcement learning (RL), self-distillation, and supervised fine-tuning (SFT) on your real tickets, docs, and tool calls.
- Unified Routing & A/B Testing: Route routine vs. complex requests across open-weight and frontier models with live evals on latency, unit cost, and accuracy.
- Multi-Modal & Structured Data: Pipelines tuned across text, code, images, and strict JSON/schema extraction for CRMs and ERPs.
- Tool-Using Workflow Agents: Custom models trained to call your APIs, browsers, and databases with Approve, Edit, or Reject gates.
- Serverless or VPC Deployment: Dedicated serverless endpoints or private VPC deployment so proprietary data stays within your boundary.
- Observability & Continuous Eval: Trace inference, catch drift, and retrain on edge cases.

## Terms & How to Start
- Free 30-minute architecture call: https://www.dooza.ai/book
- Or text +1 (855) 594-6841 (sms:+18555946841?&body=MODELS)
- 14-day refundable pilot (100% refund within 14 days). Your data is never used to train third-party models.
`;
    return new Response(md, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
