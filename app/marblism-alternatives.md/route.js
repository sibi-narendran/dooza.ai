export const dynamic = 'force-static';

const MD = '# Marblism Pricing & 7 Best Marblism Alternatives (Nov 2026)\n\nPage: https://www.dooza.ai/marblism-alternatives\nInstall Dooza Crew (Free): https://crew.dooza.ai\n\n## Summary\nMarblism costs $24/month billed yearly or $44/month billed monthly for all 7 named AI employees (Eva, Sonny, Stan, Penny, Rachel, Walter, Linda), 50 hours of work, and unlimited team members (pricing checked Oct 2026).\n\n## Top Alternatives\n1. **Dooza Crew (Top Pick — Free to use):** You brief one lead agent in plain words from web or phone, and it builds the helper agents needed (research, writing, outreach, phone calls included). Every agent runs in its own isolated browser/workspace and asks for your approval before sending or paying.\n2. **Sintra AI:** Large roster of 12+ named helpers; 12-month plan $15.60/mo on sale.\n3. **Lindy AI:** No-code agent builder with 1,500+ integrations; free $50 credits (7 days), Team from $49.99/mo.\n4. **Motion:** AI project management and scheduling.\n5. **NoimosAI:** Marketing-focused AI agent.\n6. **Relevance AI:** Enterprise multi-agent builder (2,000+ integrations, custom pricing).\n7. **Cubeo AI:** No-code builder with a free plan (100 credits/mo) and paid plans from EUR 17/mo.\n';

export function GET() {
    return new Response(MD, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
