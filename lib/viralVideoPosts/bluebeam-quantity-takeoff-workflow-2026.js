// Source transcript: /home/achilles/learned/knowledge/learnings/sources/yt/20250523_hvhzC8n5Fdw.txt
// Facts: content/2026-12-17-bluebeam-quantity-takeoff-workflow.md (authored 2026-12-17; Buyer-Voice Self-Gate 5/5 PASS per Sibi DM mafeoht9).
import { yt } from './helpers';

const VIDEO_ID = 'hvhzC8n5Fdw';
const VIDEO_TITLE = 'Cleanest Way to Do Quantity Takeoffs in Bluebeam';
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const TAKEOFF_US = '/takeoff?utm_source=dooza.ai&utm_medium=blog&utm_content=bluebeam-quantity-takeoff-workflow-2026';
const TAKEOFF_AU = '/takeoff/au?utm_source=dooza.ai&utm_medium=blog&utm_content=bluebeam-quantity-takeoff-workflow-2026';
const TAKEOFF_UK = '/takeoff/uk?utm_source=dooza.ai&utm_medium=blog&utm_content=bluebeam-quantity-takeoff-workflow-2026';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const post = {
    id: 701,
    title: 'Cleanest Way to Do Quantity Takeoffs in Bluebeam (Tool Chest, Legends & Excel Export)',
    seoTitle: 'Bluebeam Quantity Takeoff Workflow: Tool Chest & Excel',
    seoDescription: 'Step-by-step Bluebeam PDF quantity takeoff: scale, color-coded Subject tags, Tool Chest, live Legends & clean CSV-to-Excel export (+ 10h outsourced option).',
    excerpt: 'Civil engineer Griffin Furlong walks through a clean, repeatable Bluebeam PDF quantity takeoff workflow — scale calibration, Subject-first color coding, reusable Tool Chests, dynamic Legends, and clean numeric CSV exports to Excel.',
    author: 'Dooza Team',
    date: '2026-12-17',
    modifiedDate: '2026-12-17',
    readTime: '5 min read',
    readTimeMinutes: 5,
    category: 'Construction Takeoff',
    tags: ['Bluebeam Takeoff', 'Bluebeam Revu', 'Quantity Takeoff', 'Tool Chest', 'Excel Export', 'Dooza Takeoff', 'Dooza Video'],
    image: '/blog/bluebeam-quantity-takeoff-workflow-2026.jpg',
    imageAlt: 'Video thumbnail for Cleanest Way to Do Quantity Takeoffs in Bluebeam by Civil Griffin',
    slug: 'bluebeam-quantity-takeoff-workflow-2026',
    video: {
        name: VIDEO_TITLE,
        description: 'Civil Griffin tutorial showing how to run clean PDF quantity takeoffs in Bluebeam using scale calibration, Subject-tagged color markups, reusable Tool Chests, dynamic Legends, Count tools, and numeric CSV exports to Excel.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2025-05-23',
    },
    tocData: [
        { id: 'short-answer', label: 'The short answer' },
        { id: 'six-step-workflow', label: 'The 6-step Bluebeam takeoff workflow' },
        { id: 'csv-export-trap', label: 'The CSV-to-Excel trap most estimators hit' },
        { id: 'when-to-outsource', label: 'Keep Bluebeam for QA — outsource heavy bid weeks' },
        { id: 'faq', label: 'FAQ' },
    ],
    faqData: [
        {
            question: 'What is the cleanest way to organize quantity takeoffs in Bluebeam?',
            answer: 'Set your drawing scale and whole-unit precision first, color-code each material or pipe size with lower opacity, and rename the Subject field (such as 18-inch RCP or 24-inch RCP) before tracing. Saving those markups into a shared Tool Chest lets dynamic Legends and Markups List CSV exports group every item automatically without manual sorting.',
        },
        {
            question: 'Why should you uncheck Include Measurement Units when exporting Bluebeam markups to CSV?',
            answer: 'If you leave Include Measurement Units checked, Bluebeam appends text suffixes like ft or sf to each cell, forcing Excel to treat your quantities as text strings instead of numbers. Unchecking it exports clean numeric values you can immediately SUM and multiply by unit rates.',
        },
        {
            question: 'When should a subcontractor outsource takeoffs instead of tracing every sheet in Bluebeam?',
            answer: 'Bluebeam is ideal for quick visual reviews and small single-sheet checks, but tracing 40-to-150-page commercial plan sets during busy bid weeks eats evenings and weekends. Dooza Trade Estimating Desk (/takeoff US, /takeoff/au Australia, /takeoff/uk UK) delivers an unlocked Excel BoQ and color-coded marked-up PDF (ready to open in Bluebeam) in 10 hours — first live takeoff $0 free (no card), then $499/mo flat US/AU (£399/mo UK) for up to 10 jobs/month, backed by a 100% refund + $100 accuracy penalty guarantee.',
        },
    ],
    content: `<h2 id="short-answer">The Short Answer: Name the Subject First, Save to Tool Chest, and Export Clean Numbers</h2>
<p><strong>The cleanest way to run a quantity takeoff in Bluebeam without AutoCAD is to calibrate scale and whole-unit precision first, color-code each item with a named <code>Subject</code> before measuring, save those markups to a reusable Tool Chest, drop a live Legend on the sheet, and export the Markups List to CSV with measurement units unchecked so Excel can sum your quantities immediately.</strong></p>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Civil Griffin (Griffin Furlong, PE) on YouTube, published May 23, 2025. ${a(VIDEO_URL, 'Watch on YouTube')}. Summary below is grounded directly in the video transcript.</p>

<h2 id="six-step-workflow">The 6-Step Bluebeam Takeoff Workflow (From the Walkthrough)</h2>
<p>Using a public master paving, grading, and drainage plan set, Griffin walks through six setup habits that prevent hours of spreadsheet cleanup later:</p>
<ol>
<li><strong>Set scale and whole-unit precision first:</strong> Calibrate the sheet scale (for example, <code>1 in = 100 ft</code>) and set measurement precision to whole feet (<code>1</code>) instead of quarter-inches so bid quantities stay readable.</li>
<li><strong>Color-code by material and rename the Subject BEFORE tracing:</strong> On the Polyline Length tool, assign distinct colors per size (orange for <code>18-inch RCP</code>, green for <code>24-inch RCP</code>), lower the opacity so it highlights without hiding linework, hide segment values (keep the caption only), and set the <strong>Subject</strong> field immediately. Every Legend and CSV row keys off that Subject name.</li>
<li><strong>Save reusable tools to the Tool Chest:</strong> Add your configured markups to a custom Tool Chest so you never rebuild styles on the next tender — and can share the exact same color standards across your estimating team.</li>
<li><strong>Drop a dynamic Legend onto the drawing:</strong> Bluebeam&rsquo;s Legend updates automatically as you trace more pipe runs or add counts, giving reviewers and project managers an instant summary right on the PDF.</li>
<li><strong>Use the Count tool (plus Split All when needed):</strong> Count discrete fixtures or structures like curb inlets in one pass. If you need to select or adjust individual marks later, right-click and choose <code>Split All</code> without breaking the live Legend total.</li>
<li><strong>Strip noise columns before exporting to Excel:</strong> Open the Markups List, toggle off unused columns (Author, Date, Color, Layer, Space, Status), and export to CSV for direct cost-estimate pricing.</li>
</ol>

<h2 id="csv-export-trap">The One CSV-to-Excel Trap Most Estimators Hit</h2>
<p>When you click <strong>Export &rarr; CSV Summary</strong> in Bluebeam&rsquo;s Markups List, the dialog asks whether to <strong>Include Measurement Units</strong>. As Griffin flags at the end of the walkthrough, <strong>uncheck it if you are building a cost estimate in Excel</strong>. Leaving units checked appends text labels to every quantity cell, which breaks <code>SUM</code> and unit-rate formulas until you strip the text out manually.</p>
<p>Want a clean, unlocked workbook layout with formulas and separate waste columns already built? Download our zero-gate templates (no email required) on the <a href="/takeoff/templates">Free Construction Takeoff &amp; BoQ Templates Hub (/takeoff/templates)</a> — covering US CSI MasterFormat, Australia ANZSMM, and UK RICS NRM2.</p>

<h2 id="when-to-outsource">Keep Bluebeam for 2-Minute QA — Outsource the Heavy Tracing on Bid Week</h2>
<p>Bluebeam is hard to beat for opening plan sets, checking addenda, and auditing marked-up overlays. The bottleneck hits when 5 to 10 multi-page commercial tenders land in the same week and tracing every polyline yourself means working past midnight.</p>
<table>
<thead>
<tr>
<th>Workflow</th>
<th>DIY Tracing in Bluebeam</th>
<th>Dooza Trade Estimating Desk (<a href="${TAKEOFF_US}">US</a> / <a href="${TAKEOFF_AU}">AU</a> / <a href="${TAKEOFF_UK}">UK</a>)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Best use</strong></td>
<td>Drawing review, addenda checks, small single-sheet takeoffs</td>
<td>Multi-page commercial bids (drywall, roofing, sitework, civil, MEP, concrete, painting)</td>
</tr>
<tr>
<td><strong>Turnaround</strong></td>
<td>Hours of manual tracing + CSV cleanup</td>
<td><strong>10 hours (24/7)</strong>, including Christmas &amp; New Year</td>
</tr>
<tr>
<td><strong>Deliverables</strong></td>
<td>Manual CSV export you clean up in Excel</td>
<td><strong>Unlocked Excel BoQ</strong> (blank unit-rate columns) + <strong>color-coded marked-up PDF</strong> you can audit in Bluebeam in 2 minutes</td>
</tr>
<tr>
<td><strong>Pricing &amp; risk</strong></td>
<td>Software seat + your estimator&rsquo;s nights &amp; weekends</td>
<td><strong>1st live takeoff $0 free</strong> (no card), then <strong>$499/mo flat</strong> US/AU (<strong>£399/mo</strong> UK) up to 10 jobs/mo · <strong>100% refund + $100 accuracy penalty</strong></td>
</tr>
</tbody>
</table>
<p>Comparing software options? Read our 2026 breakdowns on <a href="/blog/bluebeam-revu-alternatives-2026">Bluebeam Revu alternatives</a>, <a href="/blog/bluebeam-vs-planswift-vs-outsourced-takeoffs-2026">Bluebeam vs. PlanSwift vs. outsourced takeoffs</a>, or <a href="/best-construction-takeoff-services">best construction takeoff services</a>.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<h3>What is the cleanest way to organize quantity takeoffs in Bluebeam?</h3>
<p>Calibrate scale and whole-unit precision first, color-code each material or pipe size at reduced opacity, and set the Subject field before measuring. Save those markups to a shared Tool Chest so dynamic Legends and CSV exports stay organized automatically.</p>
<h3>Why should you uncheck Include Measurement Units when exporting Bluebeam markups to CSV?</h3>
<p>Unchecking Include Measurement Units exports pure numeric values instead of text strings with unit suffixes, so Excel can run SUM and unit-rate formulas immediately without cleanup.</p>
<h3>When should a subcontractor outsource takeoffs instead of tracing every sheet in Bluebeam?</h3>
<p>Keep Bluebeam for 2-minute visual QA and send heavy multi-page bids to <a href="${TAKEOFF_US}">Dooza US (/takeoff)</a>, <a href="${TAKEOFF_AU}">Dooza Australia (/takeoff/au)</a>, or <a href="${TAKEOFF_UK}">Dooza UK (/takeoff/uk)</a>. Your first live takeoff is $0 free in 10 hours (no card), followed by $499/month flat US/AU (£399/mo UK) for up to 10 jobs/month, backed by a 100% refund + $100 accuracy penalty guarantee.</p>
`,
};

export default post;
