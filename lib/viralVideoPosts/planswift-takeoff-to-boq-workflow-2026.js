// Facts: content/2026-12-18-planswift-takeoff-to-boq-workflow.md (authored 2026-12-18; Buyer-Voice Self-Gate 5/5 PASS per Sibi DM mafeoht9).
import { yt } from './helpers';

const VIDEO_ID = '2kpXeEUBfC8';
const VIDEO_TITLE = 'PlanSwift Tutorial for Beginners 2026 | Complete Takeoff to BOQ Guide';
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const TAKEOFF_US = '/takeoff?utm_source=dooza.ai&utm_medium=blog&utm_content=planswift-takeoff-to-boq-workflow-2026';
const TAKEOFF_AU = '/takeoff/au?utm_source=dooza.ai&utm_medium=blog&utm_content=planswift-takeoff-to-boq-workflow-2026';
const TAKEOFF_UK = '/takeoff/uk?utm_source=dooza.ai&utm_medium=blog&utm_content=planswift-takeoff-to-boq-workflow-2026';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const post = {
    id: 702,
    title: 'PlanSwift Takeoff to BOQ Workflow (2026): Scale, Tools & Clean Excel Export',
    seoTitle: 'PlanSwift Takeoff to BOQ Workflow: Scale, Tools & Excel',
    seoDescription: 'Step-by-step PlanSwift takeoff to Excel BOQ: English or Metric setup, scale calibration, Area/Linear/Segment/Count tools & clean export (+ 10h option).',
    excerpt: 'SwiftQS Academy walks through a complete PlanSwift quantity takeoff to Excel BOQ workflow — English vs. Metric job setup, mandatory scale calibration, Area, Linear, Segment, and Count tools, and stripping noise columns before exporting to Excel.',
    author: 'Dooza Team',
    date: '2026-12-18',
    modifiedDate: '2026-12-18',
    readTime: '5 min read',
    readTimeMinutes: 5,
    category: 'Construction Takeoff',
    tags: ['PlanSwift Takeoff', 'PlanSwift Tutorial', 'Quantity Takeoff', 'Bill of Quantities', 'Excel BOQ', 'Dooza Takeoff', 'Dooza Video'],
    image: '/blog/planswift-takeoff-to-boq-workflow-2026.jpg',
    imageAlt: 'Video thumbnail for PlanSwift Tutorial for Beginners 2026 Complete Takeoff to BOQ Guide by SwiftQS Academy',
    slug: 'planswift-takeoff-to-boq-workflow-2026',
    video: {
        name: VIDEO_TITLE,
        description: 'SwiftQS Academy walkthrough showing how to set up a PlanSwift job in English or Metric units, calibrate drawing scale, measure with Area, Linear, Segment, and Count tools, and export a clean BOQ to Excel.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-05-02',
    },
    tocData: [
        { id: 'short-answer', label: 'The short answer' },
        { id: 'when-to-outsource', label: 'DIY PlanSwift vs. 10-hour outsourced desk' },
        { id: 'six-step-workflow', label: 'The 6-step PlanSwift-to-BOQ workflow' },
        { id: 'excel-boq-cleanup', label: 'Stripping noise columns before Excel export' },
        { id: 'faq', label: 'FAQ' },
    ],
    faqData: [
        {
            question: 'How do you run a complete quantity takeoff to BOQ in PlanSwift?',
            answer: 'Create a new job with English (feet/inches) or Metric (meters/millimeters) units, import your drawings, and calibrate the drawing scale first. Measure surfaces with Area, continuous runs with Linear, broken runs with Segment, and fixtures with Count, then remove unused columns in the Estimating tab before clicking Export to Excel to add rates and amounts.',
        },
        {
            question: 'What is the difference between the Linear tool and the Segment tool in PlanSwift?',
            answer: 'Use the Linear tool for continuous runs like perimeter or partition walls (for example, 150 mm or 230 mm walls), and use the Segment tool for elements with breaks or separate pieces such as beams or segmented wall runs so PlanSwift automatically sums the separate pieces under one item.',
        },
        {
            question: 'When should a builder or subcontractor outsource takeoffs instead of tracing in PlanSwift?',
            answer: 'PlanSwift works well for small single-sheet checks, but tracing 40-to-150-page commercial plan sets during busy bid weeks eats nights and weekends. Dooza Trade Estimating Desk (/takeoff US, /takeoff/au Australia, /takeoff/uk UK) delivers an unlocked Excel BoQ and color-coded marked-up PDF in 10 hours — first live takeoff $0 free (no card), then $499/mo flat US/AU (£399/mo UK) for up to 10 jobs/month, backed by a 100% refund + $100 accuracy penalty guarantee.',
        },
    ],
    content: `<h2 id="short-answer">The Short Answer: Lock Scale First, Match the 4 Tools, and Strip Columns Before Excel</h2>
<p><strong>To turn PDF drawings into a priced Bill of Quantities (BOQ) in PlanSwift, start a new job in English (ft/in) or Metric (m/mm) units, calibrate the drawing scale before measuring anything, use Area, Linear, Segment, and Count with color-coded names, and remove unused columns in the Estimating tab before clicking Export to Excel.</strong> For heavy multi-page commercial tenders, <strong>Dooza Trade Estimating Desk</strong> delivers the finished unlocked Excel BOQ and color-coded marked-up PDF in 10 hours — first live takeoff $0 free (no card).</p>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by SwiftQS Academy on YouTube, published May 2, 2026. ${a(VIDEO_URL, 'Watch on YouTube')}. Summary below is grounded directly in the video transcript.</p>

<h2 id="when-to-outsource">DIY Tracing in PlanSwift vs. Dooza Trade Estimating Desk (2026)</h2>
<p>PlanSwift is a solid desktop digitizer for estimators who already own a license and want hands-on control over smaller jobs. When 5 to 10 commercial tenders land in the same week, manual clicking turns into midnight sessions. Here is the direct comparison:</p>
<table>
<thead>
<tr>
<th>Workflow</th>
<th>DIY Tracing in PlanSwift</th>
<th>Dooza Trade Estimating Desk (<a href="${TAKEOFF_US}">US</a> / <a href="${TAKEOFF_AU}">AU</a> / <a href="${TAKEOFF_UK}">UK</a>)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Best use</strong></td>
<td>Small single-sheet takeoffs, quick addenda checks, in-house QS teams</td>
<td>Multi-page commercial bids (drywall, roofing, concrete, framing, MEP, painting, civil)</td>
</tr>
<tr>
<td><strong>Units &amp; standards</strong></td>
<td>English (ft/in) or Metric (m/mm) set per job</td>
<td>US CSI MasterFormat (SF/LF/CY), AU ANZSMM (m&sup2;/lm/m&sup3;), UK RICS NRM2</td>
</tr>
<tr>
<td><strong>Turnaround</strong></td>
<td>Hours of manual tracing + Excel formatting</td>
<td><strong>10 hours (24/7)</strong>, including Christmas &amp; New Year</td>
</tr>
<tr>
<td><strong>Deliverables</strong></td>
<td>Raw Excel export you format and price yourself</td>
<td><strong>Unlocked Excel BOQ</strong> (blank unit-rate columns) + <strong>color-coded marked-up PDF</strong> for 2-minute QA</td>
</tr>
<tr>
<td><strong>Pricing &amp; risk</strong></td>
<td>Desktop software license + estimator&rsquo;s evenings</td>
<td><strong>1st live takeoff $0 free</strong> (no card), then <strong>$499/mo flat</strong> US/AU (<strong>£399/mo</strong> UK) up to 10 jobs/mo &middot; <strong>100% refund + $100 accuracy penalty</strong></td>
</tr>
</tbody>
</table>

<h2 id="six-step-workflow">The 6-Step PlanSwift Takeoff-to-BOQ Workflow (From the Walkthrough)</h2>
<p>SwiftQS Academy walks through a complete beginner-to-BOQ session from a blank workspace to a formatted Excel sheet:</p>
<ol>
<li><strong>Create a New Job and pick English or Metric units:</strong> From the Home tab, click <code>New</code>, enter your client/quote number and project location, and choose <strong>English</strong> (feet and inches) or <strong>Metric</strong> (meters and millimeters) to match your region before importing drawings into the Pages panel.</li>
<li><strong>Set the drawing scale before anything else:</strong> PlanSwift will not produce accurate quantities without a calibrated scale. Set it automatically using the printed scale on the title block, or calibrate manually against a known dimension line on the sheet.</li>
<li><strong>Measure surfaces with the Area tool:</strong> Click <code>Area</code>, name the trade item (such as kitchen tiling or garage floor finish), pick a distinct color and fill type, and trace the room perimeter. Use <code>New Section</code> to add multiple rooms under the same takeoff item without creating duplicate rows.</li>
<li><strong>Measure continuous walls with the Linear tool:</strong> Click <code>Linear</code>, name each wall thickness separately (for example, <code>150 mm wall</code> vs. <code>230 mm wall</code>), assign distinct colors, and trace point-to-point runs.</li>
<li><strong>Measure broken runs with the Segment tool:</strong> For beams or segmented walls with gaps and breaks, switch to <code>Segment</code> so PlanSwift sums all separate pieces automatically under one item.</li>
<li><strong>Tally discrete items with the Count tool:</strong> Click <code>Count</code>, select a shape, color, and name (doors, electrical sockets, lighting fixtures), and click each symbol on the plan to generate an instant count.</li>
</ol>

<h2 id="excel-boq-cleanup">Stripping Noise Columns Before Exporting Your BOQ to Excel</h2>
<p>Before clicking <strong>Export to Excel</strong> in PlanSwift&rsquo;s Estimating tab, remove columns you do not want cluttering your tender sheet (such as Markup, Price, or Color). Once Excel opens with your clean takeoff quantities, add your <strong>Description</strong>, <strong>Rate</strong>, and <strong>Amount</strong> columns to price the job cleanly.</p>
<p>Want a ready-to-price workbook with formulas and waste columns already built? Download our zero-gate templates (no email required) on the <a href="/takeoff/templates">Free Construction Takeoff &amp; BoQ Templates Hub (/takeoff/templates)</a> — formatted for US CSI MasterFormat, Australia ANZSMM, and UK RICS NRM2.</p>
<p>Comparing estimating software? Read our 2026 guides on <a href="/blog/planswift-alternatives-2026">PlanSwift alternatives</a>, <a href="/blog/bluebeam-vs-planswift-vs-outsourced-takeoffs-2026">Bluebeam vs. PlanSwift vs. outsourced takeoffs</a>, or <a href="/blog/bluebeam-quantity-takeoff-workflow-2026">Bluebeam quantity takeoff workflow</a>.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<h3>How do you run a complete quantity takeoff to BOQ in PlanSwift?</h3>
<p>Start a new job in English or Metric units, import your PDF drawings, and calibrate the scale first. Measure with Area, Linear, Segment, and Count using color-coded item names, remove unused columns in the Estimating tab, and export to Excel to add unit rates and amounts.</p>
<h3>What is the difference between the Linear tool and the Segment tool in PlanSwift?</h3>
<p>The Linear tool measures continuous runs like uninterrupted walls, while the Segment tool measures separate pieces or elements with breaks (such as beams or segmented walls) and sums them automatically under one item.</p>
<h3>When should a builder or subcontractor outsource takeoffs instead of tracing in PlanSwift?</h3>
<p>Keep PlanSwift for quick single-sheet checks and send heavy multi-page commercial tenders to <a href="${TAKEOFF_US}">Dooza US (/takeoff)</a>, <a href="${TAKEOFF_AU}">Dooza Australia (/takeoff/au)</a>, or <a href="${TAKEOFF_UK}">Dooza UK (/takeoff/uk)</a>. Dooza Trade Estimating Desk delivers your first live takeoff $0 free in 10 hours (no card), then $499/month flat US/AU (£399/mo UK) for up to 10 jobs/month, backed by a 100% refund + $100 accuracy penalty guarantee.</p>
`,
};

export default post;
