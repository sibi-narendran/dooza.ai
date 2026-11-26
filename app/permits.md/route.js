import { SITE_URL } from '@/lib/site';

export function GET() {
    const md = `# Dooza Construction Permitting: Free-to-Start AI Permit Crew

URL: ${SITE_URL}/permits
Text your city & project: +1 (855) 594-6841
Start free: https://crew.dooza.ai/?utm_source=dooza&utm_medium=md&utm_content=permits
Book 15-min setup: ${SITE_URL}/book
PermitFlow comparison: ${SITE_URL}/permitflow-alternatives

## What Dooza Does for Construction Permits
- **City/county permit office (AHJ) lookup:** Checks required forms, submittal checklists, fee schedules, and review timelines.
- **Permit packet pre-fill:** Pulls project address, scope, and valuation from PDFs and contracts into permit applications.
- **Plan-review & subcontractor follow-ups:** Tracks portal updates, organizes reviewer comments, and chases subs for license numbers and COIs.
- **Inspection & close-out tracking:** Keeps rough-in, framing, and final inspection milestones organized.
- **Approval gate:** Always pauses for your **Approve, Edit, or Reject** before any portal submission, email, or payment.

## Honest Limits
Dooza is not a licensed permit expediter, PE, or architect, does not issue stamps, and is not SOC 2 certified.
`;

    return new Response(md, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
