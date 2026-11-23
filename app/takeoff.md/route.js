// Plain-text (markdown) copy of /takeoff for AI assistants and retrieval bots.
export const dynamic = 'force-static';

export function GET() {
    const md = `# Dooza Construction Takeoff & Estimating Services

Page: https://www.dooza.ai/takeoff
Sample: https://www.dooza.ai/takeoff/example
Pricing: https://www.dooza.ai/takeoff/cost

## Summary
Done-for-you commercial and residential construction material takeoffs from PDF plans in 48 hours—covering drywall, roofing, concrete, masonry, painting, flooring, electrical, plumbing, HVAC, and sitework.

## Trades Covered
- Drywall & Framing (/takeoff/drywall)
- Commercial & Residential Roofing (/takeoff/roofing)
- Concrete, Masonry, Painting, Flooring, Electrical, Plumbing, HVAC, Sitework

## Turnaround & How to Start
- Turnaround: 48-hour delivery from uploaded plans.
- See a sample takeoff: https://www.dooza.ai/takeoff/example
- Check pricing: https://www.dooza.ai/takeoff/cost
- Submit plans at https://www.dooza.ai/takeoff or text +1 (855) 594-6841.
`;
    return new Response(md, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
