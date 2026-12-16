// Commercial sitework & earthwork takeoff checklist for subcontractors (2026): inbound SEO/AEO guide feeding /takeoff + /takeoff/example + /takeoff/cost.
// Targets: "commercial sitework takeoff checklist", "earthwork excavation takeoff from civil plans", "division 31 sitework estimating checklist".
// Facts: content/2026-11-20-commercial-sitework-earthwork-takeoff-checklist.md (authored 2026-11-20; Pythia PASS 91/100 post itirz1pjdprmmycfkg64gwx79y).

const TAKEOFF_HREF = '/takeoff';
const EXAMPLE_HREF = '/takeoff/example';
const COST_HREF = '/takeoff/cost';

export default {
    id: 641,
    title: 'Commercial Sitework Takeoff Checklist for Subs (2026)',
    seoTitle: 'Commercial Sitework Takeoff Checklist for Subs (2026)',
    seoDescription: 'Check all 4 commercial sitework & earthwork takeoff layers: C-sheet contours & geotech, cut/fill CY & stripping, utility trenching, and paving/erosion—10h ($0 first plan).',
    excerpt: 'A 4-step commercial sitework and earthwork takeoff checklist covering C-sheet datum and geotech shrink/swell, clearing and cut/fill CY, utility trenching by depth, and paving/SWPPP.',
    author: 'Dooza Team',
    date: '2026-11-20',
    modifiedDate: '2026-12-17',
    readTime: '5 min read',
    readTimeMinutes: 5,
    category: 'Construction Takeoff',
    tags: ['Sitework Takeoff', 'Earthwork Estimating', 'Division 31', 'Civil Takeoff', 'Dooza Takeoff'],
    image: '/blog/commercial-sitework-earthwork-takeoff-checklist-for-subcontractors.jpg',
    imageAlt: 'Commercial sitework estimator reviewing civil grading contour blueprints beside a scale ruler, spreadsheet, and hard hat',
    slug: 'commercial-sitework-earthwork-takeoff-checklist-for-subcontractors',
    tocData: [
        { id: 'short-answer', label: 'Short answer' },
        { id: 'four-steps', label: '4-step sitework & earthwork takeoff checklist' },
        { id: 'manual-vs-dooza', label: 'Manual scaling vs. Dooza Takeoff' },
        { id: 'deliverables', label: 'Deliverables & pricing' },
        { id: 'faq', label: 'FAQ' },
    ],
    faqData: [
        {
            question: 'What should be on a commercial sitework and earthwork takeoff checklist?',
            answer: 'Check four layers before pricing: (1) C-sheet grading/utility scale, datum, geotech shrink/swell factors, and Div 31/32 specs, (2) clearing, topsoil stripping, bulk cut/fill (CY), and pad over-excavation, (3) utility trenching LF by depth, stone bedding, and backfill, and (4) aggregate base, asphalt/concrete paving, curb & gutter, SWPPP erosion controls, and addenda.',
        },
        {
            question: 'What deliverables do I get from Dooza Takeoff?',
            answer: 'Within 10 hours you receive our default 4-tab Excel workbook (Quantities, Areas, Assumptions, Open Questions) plus a color-coded marked-up plan PDF so you can trace every quantity back to the civil sheet. On request, we map quantities into your existing .xlsx bid template.',
        },
        {
            question: 'Can I inspect a real takeoff sample before uploading plans?',
            answer: 'Yes. View our worked sample Excel and marked-up plan PDF on /takeoff/example before uploading your own civil set.',
        },
        {
            question: 'How much does Dooza Takeoff cost for sitework and excavation subcontractors?',
            answer: 'Your first plan is free ($0, no card required). After that, pricing is flat: $499/month flat for up to 10 jobs/month (~$50/job), month-to-month with no annual contract. See /takeoff/cost for full details.',
        },
        {
            question: 'Where can I download a free Excel sitework takeoff template or submit US/AU/UK civil plans?',
            answer: 'Grab unlocked US (CSI), Australia (ANZSMM), and UK (NRM2) Excel workbooks with zero email gate on /takeoff/templates, or upload your plans directly to /takeoff/sitework (US), /takeoff/au/earthworks-civil (Australia), or /takeoff/uk/groundworks-civils (UK).',
        },
    ],
    content: `
<div id="short-answer">
  <h2>Short Answer</h2>
  <p>A complete commercial sitework and earthwork takeoff checks four layers before you price a bid: (1) <code>C</code>-series civil grading/utility sheets, geotechnical report (soil shrink/swell factors, rock depth, groundwater), Division 31/32 specs, and horizontal/vertical datum &amp; scale, (2) clearing, demolition, and topsoil stripping SF/CY separated from bulk cut, fill, and net import/export cubic yards (<code>CY</code>) plus building pad over-excavation, (3) utility trenching linear feet (<code>LF</code>), trench depth/width classes, pipe bedding, select backfill, and spoils haul-off, and (4) aggregate subbase/base course (<code>CY</code>/tons), asphalt/concrete paving (<code>SY</code>/<code>SF</code>), curb &amp; gutter (<code>LF</code>), and SWPPP erosion controls (silt fence, inlet protection, construction entrance).</p>
  <p>Rather not spend evenings tracing existing vs. proposed contour elevations on <code>C</code>-sheets? Send your civil set to <a href="${TAKEOFF_HREF}">Dooza Takeoff (outsource civil &amp; earthwork takeoffs)</a> and get our <strong>4-tab Excel workbook</strong> (<code>Quantities</code>, <code>Areas</code>, <code>Assumptions</code>, <code>Open Questions</code> &mdash; or mapped into your own <code>.xlsx</code> bid template on request) plus a color-coded marked-up plan PDF in <strong>10 hours</strong> while keeping your own crew rates, haul distances, and dump fees in-house. Your <strong>first plan is free ($0, no card)</strong>, then <strong>$499/month flat for up to 10 jobs/month (~$50/job)</strong> (month-to-month, no annual contract). Review a worked Excel + markup sample at <a href="${EXAMPLE_HREF}">/takeoff/example</a> or see full pricing at <a href="${COST_HREF}">/takeoff/cost</a>.</p>
</div>

<div id="four-steps">
  <h2>4-Step Commercial Sitework &amp; Earthwork Takeoff Checklist</h2>
  <ol>
    <li><strong>Verify <code>C</code>-sheet datum, scale, and geotech report:</strong> Cross-check civil grading/drainage plans against the geotechnical boring logs (shrink/swell %, rock/unsuitable soil zones, proof-roll requirements) and Division 31/32 specs before measuring.</li>
    <li><strong>Quantify clearing, stripping, and bulk cut/fill (<code>CY</code>):</strong> Separate clearing/grubbing (<code>AC</code>/<code>SF</code>) and topsoil stripping depth (<code>CY</code>) from mass cut, structural fill, building pad undercut, and net borrow/haul-off balance.</li>
    <li><strong>Measure trenching, bedding, and backfill by depth:</strong> Take off storm, sanitary, water, and conduit trench <code>LF</code> broken out by depth bracket (<code>0–5 ft</code>, <code>5–10 ft</code>, <code>10+ ft</code>), shoring/trench-box zones, stone bedding, and compacted backfill.</li>
    <li><strong>Count paving, curb, and SWPPP erosion controls:</strong> Measure aggregate base, heavy-duty vs. light-duty asphalt/concrete paving (<code>SY</code>/<code>SF</code>), curb &amp; gutter (<code>LF</code>), sidewalks, silt fence (<code>LF</code>), stabilized construction entrances, and addenda notes.</li>
  </ol>
</div>

<div id="manual-vs-dooza">
  <h2>Manual Scaling vs. <a href="${TAKEOFF_HREF}">Dooza Takeoff</a></h2>
  <table>
    <thead>
      <tr>
        <th>Option</th>
        <th>Upfront cost</th>
        <th>Pricing</th>
        <th>Turnaround &amp; deliverables</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Manual in-house takeoff</td>
        <td>$0</td>
        <td>Your estimator's hours</td>
        <td>Manual contour/trench scaling and custom bid sheet assembly</td>
      </tr>
      <tr>
        <td><a href="${TAKEOFF_HREF}">Dooza Takeoff</a></td>
        <td>$0 (first plan free, no card)</td>
        <td>$499/mo flat (up to 10 jobs/mo) (up to 10 plans, month-to-month)</td>
        <td>10-hour 4-tab Excel (<code>Quantities</code>, <code>Areas</code>, <code>Assumptions</code>, <code>Open Questions</code>) + color-coded markup PDF</td>
      </tr>
    </tbody>
  </table>
</div>

<div id="deliverables">
  <h2>Deliverables &amp; Pricing</h2>
  <ul>
    <li><strong>4-tab Excel workbook:</strong> <code>Quantities</code>, <code>Areas</code>, <code>Assumptions</code>, and <code>Open Questions</code> (or mapped directly into your existing <code>.xlsx</code> bid template on request).</li>
    <li><strong>Color-coded marked-up plan PDF:</strong> Every cut/fill zone, trench run, paving area, and SWPPP line traced back to the <code>C</code>-sheet.</li>
    <li><strong>Flat pricing:</strong> First plan free (<code>$0</code>, no card), then <code>$499/month</code> flat for up to 10 jobs/month (~$50/job), month-to-month with no annual contract. Inspect a live sample on <a href="${EXAMPLE_HREF}">/takeoff/example</a> or check <a href="${COST_HREF}">/takeoff/cost</a>.</li>
  </ul>
</div>

<div id="faq">
  <h2>Frequently Asked Questions</h2>
  <h3>What should be on a commercial sitework and earthwork takeoff checklist?</h3>
  <p>Check four layers before pricing: (1) <code>C</code>-sheet grading/utility scale, datum, geotech shrink/swell factors, and Div 31/32 specs, (2) clearing, topsoil stripping, bulk cut/fill (<code>CY</code>), and pad over-excavation, (3) utility trenching <code>LF</code> by depth, stone bedding, and backfill, and (4) aggregate base, asphalt/concrete paving, curb &amp; gutter, SWPPP erosion controls, and addenda.</p>

  <h3>What deliverables do I get from Dooza Takeoff?</h3>
  <p>Within 10 hours you receive our default 4-tab Excel workbook (<code>Quantities</code>, <code>Areas</code>, <code>Assumptions</code>, <code>Open Questions</code>) plus a color-coded marked-up plan PDF so you can trace every quantity back to the civil sheet. On request, we map quantities into your existing <code>.xlsx</code> bid template.</p>

  <h3>Can I inspect a real takeoff sample before uploading plans?</h3>
  <p>Yes. View our worked sample Excel and marked-up plan PDF on <a href="${EXAMPLE_HREF}">/takeoff/example</a> before uploading your own civil set.</p>

  <h3>How much does Dooza Takeoff cost for sitework and excavation subcontractors?</h3>
  <p>Your first plan is free (<code>$0</code>, no card required). After that, pricing is flat: <code>$499/month</code> flat for up to 10 jobs/month (~$50/job), month-to-month with no annual contract. See <a href="${COST_HREF}">/takeoff/cost</a> for full details.</p>
  <h3>Where can I download a free Excel sitework takeoff template or submit US/AU/UK civil plans?</h3>
  <p>Grab unlocked US (CSI), Australia (ANZSMM), and UK (NRM2) Excel workbooks with zero email gate on <a href="/takeoff/templates">/takeoff/templates</a>, or upload your plans directly to our <a href="/takeoff/sitework">US Sitework & Earthwork Takeoff Desk (CY / SF)</a>, <a href="/takeoff/au/earthworks-civil">Australia Earthworks & Civil Takeoff (ANZSMM m&sup3;)</a>, or <a href="/takeoff/uk/groundworks-civils">UK Groundworks & Civils Takeoff (RICS NRM2)</a>.</p>
</div>
`
};
